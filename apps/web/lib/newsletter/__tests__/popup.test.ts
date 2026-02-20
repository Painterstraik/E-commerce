import test from "node:test";
import assert from "node:assert/strict";
import {
  NEWSLETTER_COOLDOWN_KEY,
  NEWSLETTER_STATUS_KEY,
  setNewsletterStatus,
  shouldShowNewsletterPopup
} from "../popup.ts";

function createStorage() {
  const map = new Map<string, string>();
  return {
    getItem(key: string) {
      return map.has(key) ? map.get(key)! : null;
    },
    setItem(key: string, value: string) {
      map.set(key, value);
    },
    removeItem(key: string) {
      map.delete(key);
    },
    clear() {
      map.clear();
    }
  } as Storage;
}

test("shows popup by default", () => {
  const storage = createStorage();
  assert.equal(shouldShowNewsletterPopup(storage, Date.now()), true);
});

test("hides popup when already subscribed", () => {
  const storage = createStorage();
  storage.setItem(NEWSLETTER_STATUS_KEY, "subscribed");
  assert.equal(shouldShowNewsletterPopup(storage, Date.now()), false);
});

test("respects 7-day cooldown for dismissed status", () => {
  const storage = createStorage();
  const now = Date.now();

  setNewsletterStatus(storage, "dismissed", now);
  const cooldown = Number(storage.getItem(NEWSLETTER_COOLDOWN_KEY));

  assert.equal(cooldown > now, true);
  assert.equal(shouldShowNewsletterPopup(storage, now + 60_000), false);
  assert.equal(shouldShowNewsletterPopup(storage, cooldown + 1), true);
});
