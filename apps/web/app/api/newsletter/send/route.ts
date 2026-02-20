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
  if (!adminToken) {
    return false;
  }

  const headerToken = request.headers.get("x-admin-token") || "";
  const authHeader = request.headers.get("authorization") || "";
  const bearer = authHeader.startsWith("Bearer ") ? authHeader.slice(7) : "";
  return headerToken === adminToken || bearer === adminToken;
}

export async function POST(request: Request) {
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

  let body: { campaign?: number };
  try {
    body = (await request.json()) as { campaign?: number };
  } catch {
    body = {};
  }

  const requestedCampaign = Number(body.campaign);
  const campaign = Number.isInteger(requestedCampaign) && requestedCampaign > 0 ? requestedCampaign : sentCount + 1;

  if (campaign !== sentCount + 1) {
    return NextResponse.json(
      { error: `Expected next campaign ${sentCount + 1}, got ${campaign}` },
      { status: 400 }
    );
  }

  const { data: subscribers, error: subscriberError } = await getActiveSubscribers();
  if (subscriberError) {
    return NextResponse.json({ error: "subscriber load failed" }, { status: 500 });
  }

  const recipients = (subscribers ?? []).map((row) => row.email);
  if (!recipients.length) {
    return NextResponse.json({ ok: true, sent: false, reason: "no recipients" });
  }

  await sendCampaignEmail(campaign, recipients);
  const updateResult = await markCampaignSent(campaign);
  if (updateResult.error) {
    return NextResponse.json({ error: "campaign counter update failed" }, { status: 500 });
  }

  return NextResponse.json({ ok: true, sent: true, campaign, recipients: recipients.length });
}
