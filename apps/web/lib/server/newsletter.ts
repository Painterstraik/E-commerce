import { createClient, type PostgrestError, type SupabaseClient } from "@supabase/supabase-js";
import { getSupabaseAdminClient } from "./supabaseAdmin.ts";

export const MAX_CAMPAIGNS = 3;

export type CampaignContent = {
  subject: string;
  html: string;
};

const CAMPAIGNS: Record<number, CampaignContent> = {
  1: {
    subject: "Plug & Scrub: Starter Newsletter",
    html: "<h1>Willkommen bei Plug & Scrub</h1><p>Neue Produkte und Guides sind live.</p>"
  },
  2: {
    subject: "PC Upgrade Guide + Deals",
    html: "<h1>Upgrade Woche</h1><p>Neue Komponenten mit Fokus auf Kompatibilitat.</p>"
  },
  3: {
    subject: "Finale Kampagne",
    html: "<h1>Danke fur das Projekt</h1><p>Das Newsletter-Projekt endet nach Kampagne 3.</p>"
  }
};

export function normalizeEmail(value: string) {
  return value.trim().toLowerCase();
}

export function isValidNewsletterEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function getSupabasePublicClient(): SupabaseClient {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

  if (!supabaseUrl || !supabaseAnonKey) {
    throw new Error(
      "Missing NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_ANON_KEY"
    );
  }

  return createClient(supabaseUrl, supabaseAnonKey, {
    auth: { persistSession: false, autoRefreshToken: false }
  });
}

function isDuplicateEmailError(error: PostgrestError | null) {
  if (!error) return false;
  return error.code === "23505" || /duplicate|unique/i.test(error.message);
}

export async function upsertSubscriber(email: string) {
  try {
    const supabase = getSupabaseAdminClient();
    const { error } = await supabase.from("newsletter_subscribers").upsert({ email }, { onConflict: "email", ignoreDuplicates: false });

    if (isDuplicateEmailError(error)) {
      return { error: null };
    }

    return { error };
  } catch {
    const supabase = getSupabasePublicClient();
    const { error } = await supabase
      .from("newsletter_subscribers")
      .insert({ email });

    if (isDuplicateEmailError(error)) {
      return { error: null };
    }

    return { error };
  }
}

export async function getCampaignMeta() {
  const supabase = getSupabaseAdminClient();
  const { data, error } = await supabase
    .from("newsletter_campaign_meta")
    .select("id,sent_count,last_sent_at")
    .eq("id", 1)
    .maybeSingle();

  if (error) {
    return { data: null, error };
  }

  if (data) {
    return { data, error: null };
  }

  const { data: inserted, error: insertError } = await supabase
    .from("newsletter_campaign_meta")
    .insert({ id: 1, sent_count: 0 })
    .select("id,sent_count,last_sent_at")
    .single();

  return { data: inserted, error: insertError };
}

export async function markCampaignSent(nextCount: number) {
  const supabase = getSupabaseAdminClient();
  const { error } = await supabase
    .from("newsletter_campaign_meta")
    .update({ sent_count: nextCount, last_sent_at: new Date().toISOString() })
    .eq("id", 1);
  return { error };
}

export async function getActiveSubscribers() {
  const supabase = getSupabaseAdminClient();
  return supabase.from("newsletter_subscribers").select("email");
}

async function sendViaResend({
  to,
  subject,
  html
}: {
  to: string;
  subject: string;
  html: string;
}) {
  const apiKey = process.env.RESEND_API_KEY || "";
  const from = process.env.NEWSLETTER_FROM_EMAIL || "";

  if (!apiKey || !from) {
    throw new Error("Missing RESEND_API_KEY or NEWSLETTER_FROM_EMAIL");
  }

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`
    },
    body: JSON.stringify({ from, to, subject, html })
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`Resend failed: ${response.status} ${text}`);
  }
}

export async function sendCampaignEmail(campaignNumber: number, recipients: string[]) {
  const content = CAMPAIGNS[campaignNumber];
  if (!content) {
    throw new Error("Invalid campaign number");
  }

  await Promise.all(
    recipients.map((recipient) =>
      sendViaResend({
        to: recipient,
        subject: content.subject,
        html: content.html
      })
    )
  );
}

export function canSendCampaign(currentCount: number) {
  return currentCount < MAX_CAMPAIGNS;
}

