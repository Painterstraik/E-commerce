import test from "node:test";
import assert from "node:assert/strict";
import { validateSubscribePayload, isDuplicateConflict } from "../subscribe.ts";

test("accepts valid payload", () => {
  const result = validateSubscribePayload({ email: "Test@Mail.com", consent: true });
  assert.equal(result.ok, true);
  if (result.ok) {
    assert.equal(result.email, "test@mail.com");
  }
});

test("rejects invalid email", () => {
  const result = validateSubscribePayload({ email: "invalid", consent: true });
  assert.deepEqual(result, { ok: false, error: "Ungultige Email" });
});

test("rejects missing consent", () => {
  const result = validateSubscribePayload({ email: "test@mail.com", consent: false });
  assert.deepEqual(result, { ok: false, error: "Consent erforderlich" });
});

test("detects duplicate conflict message", () => {
  assert.equal(isDuplicateConflict("duplicate key value violates unique constraint"), true);
  assert.equal(isDuplicateConflict("network timeout"), false);
});
