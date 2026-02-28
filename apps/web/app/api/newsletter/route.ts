import { NextResponse } from "next/server";
import {
  isValidNewsletterEmail,
  normalizeEmail,
  upsertSubscriber
} from "@/lib/server/newsletter";

export async function POST(request: Request) {
  let body: { email?: string };
  try {
    body = (await request.json()) as { email?: string };
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const email = normalizeEmail(String(body.email || ""));
  if (!isValidNewsletterEmail(email)) {
    return NextResponse.json({ error: "Ungultige Email" }, { status: 400 });
  }

  try {
    const { error } = await upsertSubscriber(email);
    if (error) {
      return NextResponse.json({ error: "Speichern fehlgeschlagen" }, { status: 500 });
    }
  } catch {
    return NextResponse.json({ error: "Newsletter-Service nicht verfügbar" }, { status: 500 });
  }

  return NextResponse.json({ ok: true, status: "active" });
}
