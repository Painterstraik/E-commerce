import { NextResponse } from "next/server";
import {
  upsertSubscriber
} from "@/lib/server/newsletter";
import { validateSubscribePayload } from "@/lib/newsletter/subscribe";

export async function POST(request: Request) {
  let body: { email?: string; consent?: boolean };
  try {
    body = (await request.json()) as { email?: string; consent?: boolean };
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const validation = validateSubscribePayload(body);
  if (!validation.ok) {
    return NextResponse.json({ error: validation.error }, { status: 400 });
  }

  try {
    const { error } = await upsertSubscriber(validation.email);
    if (error) {
      console.error("Newsletter subscribe DB error:", error.message);
      return NextResponse.json(
        { error: `Speichern fehlgeschlagen: ${error.message}` },
        { status: 500 }
      );
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unbekannter Fehler";
    console.error("Newsletter subscribe runtime error:", message);
    return NextResponse.json(
      { error: `Newsletter-Service nicht korrekt konfiguriert: ${message}` },
      { status: 500 }
    );
  }

  return NextResponse.json({ ok: true, status: "active" });
}
