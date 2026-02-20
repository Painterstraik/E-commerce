import { NextResponse } from "next/server";
import {
  isValidNewsletterEmail,
  normalizeEmail,
  upsertSubscriber
} from "@/lib/server/newsletter";

export async function POST(request: Request) {
  let body: { email?: string; consent?: boolean };
  try {
    body = (await request.json()) as { email?: string; consent?: boolean };
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const email = normalizeEmail(String(body.email || ""));
  const consent = Boolean(body.consent);

  if (!isValidNewsletterEmail(email)) {
    return NextResponse.json({ error: "Ungultige Email" }, { status: 400 });
  }

  if (!consent) {
    return NextResponse.json({ error: "Consent erforderlich" }, { status: 400 });
  }

  const { error } = await upsertSubscriber(email);
  if (error) {
    return NextResponse.json({ error: "Speichern fehlgeschlagen" }, { status: 500 });
  }

  return NextResponse.json({ ok: true, status: "active" });
}
