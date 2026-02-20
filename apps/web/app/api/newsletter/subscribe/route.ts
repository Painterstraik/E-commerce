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

  const { error } = await upsertSubscriber(validation.email);
  if (error) {
    return NextResponse.json({ error: "Speichern fehlgeschlagen" }, { status: 500 });
  }

  return NextResponse.json({ ok: true, status: "active" });
}
