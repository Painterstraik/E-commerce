import { NextResponse } from "next/server";
import {
  canSendCampaign,
  getActiveSubscribers,
  getCampaignMeta,
  markCampaignSent,
  sendCampaignEmail
} from "@/lib/server/newsletter";

function isAuthorized(request: Request) {
  const adminToken = process.env.ADMIN_TOKEN || "";
  if (!adminToken) return true;
  const authHeader = request.headers.get("authorization") || "";
  const bearer = authHeader.startsWith("Bearer ") ? authHeader.slice(7) : "";
  return bearer === adminToken;
}

export async function GET(request: Request) {
  if (!isAuthorized(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const metaResult = await getCampaignMeta();
  if (metaResult.error || !metaResult.data) {
    return NextResponse.json({ error: "campaign meta load failed" }, { status: 500 });
  }

  const sentCount = metaResult.data.sent_count;
  if (!canSendCampaign(sentCount)) {
    return NextResponse.json({ ok: true, sent: false, reason: "max campaigns reached" });
  }

  const targetCampaign = sentCount + 1;
  const { data: subscribers, error: subscriberError } = await getActiveSubscribers();
  if (subscriberError) {
    return NextResponse.json({ error: "subscriber load failed" }, { status: 500 });
  }

  const recipients = (subscribers ?? []).map((row) => row.email);
  if (!recipients.length) {
    return NextResponse.json({ ok: true, sent: false, reason: "no recipients" });
  }

  await sendCampaignEmail(targetCampaign, recipients);
  const updateResult = await markCampaignSent(targetCampaign);
  if (updateResult.error) {
    return NextResponse.json({ error: "campaign counter update failed" }, { status: 500 });
  }

  return NextResponse.json({ ok: true, sent: true, campaign: targetCampaign, recipients: recipients.length });
}
