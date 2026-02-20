import test from "node:test";
import assert from "node:assert/strict";
import { MAX_CAMPAIGNS, canSendCampaign } from "../../server/newsletter.ts";

test("allows sending while sent_count is below max", () => {
  assert.equal(canSendCampaign(0), true);
  assert.equal(canSendCampaign(2), true);
});

test("stops once campaign 3 is reached", () => {
  assert.equal(MAX_CAMPAIGNS, 3);
  assert.equal(canSendCampaign(3), false);
  assert.equal(canSendCampaign(4), false);
});
