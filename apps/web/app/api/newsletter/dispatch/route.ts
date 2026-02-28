import { NextResponse } from "next/server";
import { getSupabaseAdminClient } from "@/lib/server/supabaseAdmin";

export const runtime = "nodejs";

const BATCH_SIZE = 50;

function chunk<T>(items: T[], size: number): T[][] {
  const chunks: T[][] = [];
  for (let index = 0; index < items.length; index += size) {
    chunks.push(items.slice(index, index + size));
  }
  return chunks;
}

async function sendWithResend(to: string, subject: string, html: string) {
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
    const details = await response.text();
    throw new Error(`Resend error (${response.status}): ${details}`);
  }
}

export async function GET(request: Request) {
  const url = new URL(request.url);
  const key = url.searchParams.get("key") || "";
  const cronSecret = process.env.CRON_SECRET || "";

  if (!cronSecret || key !== cronSecret) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  let emails: string[] = [];
  try {
    const supabase = getSupabaseAdminClient();
    const { data, error } = await supabase
      .from("newsletter_subscribers")
      .select("email");

    if (error) {
      throw error;
    }

    emails = (data ?? [])
      .map((row) => String(row.email || "").trim().toLowerCase())
      .filter((email) => email.length > 0);
  } catch {
    return NextResponse.json(
      { ok: false, error: "Failed to load newsletter subscribers" },
      { status: 500 }
    );
  }

  const subject = "Plug & Scrub Newsletter";
  const html =
    "<h1>Hallo!</h1><p>Vielen Dank fuer dein Abo. Hier ist dein aktuelles Newsletter-Update.</p>";

  let sent = 0;
  let failed = 0;
  const batches = chunk(emails, BATCH_SIZE);

  for (const batch of batches) {
    const results = await Promise.allSettled(
      batch.map((email) => sendWithResend(email, subject, html))
    );

    results.forEach((result) => {
      if (result.status === "fulfilled") {
        sent += 1;
      } else {
        failed += 1;
      }
    });
  }

  return NextResponse.json({ ok: true, sent, failed });
}
