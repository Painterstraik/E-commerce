import { NextResponse } from "next/server";

type TelemetryPayload = {
  event: "guide_start" | "search_failed";
  guideId: string;
  details?: Record<string, string>;
};

export async function POST(request: Request) {
  let body: TelemetryPayload;
  try {
    body = (await request.json()) as TelemetryPayload;
  } catch {
    return NextResponse.json({ error: "Invalid telemetry payload" }, { status: 400 });
  }

  if (!body.event || !body.guideId) {
    return NextResponse.json({ error: "Missing event or guideId" }, { status: 400 });
  }

  console.info("[chatbot-telemetry]", {
    event: body.event,
    guideId: body.guideId,
    details: body.details ?? {},
    at: new Date().toISOString()
  });

  return NextResponse.json({ ok: true });
}
