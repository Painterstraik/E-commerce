export const NEWSLETTER_STATUS_KEY = "newsletterStatus";
export const NEWSLETTER_COOLDOWN_KEY = "newsletterCooldownUntil";

export type NewsletterStatus = "subscribed" | "dismissed";

export function getPopupDelaySeconds() {
  return 120 + Math.floor(Math.random() * 61);
}

export function shouldShowNewsletterPopup(storage: Storage, nowMs: number) {
  const status = storage.getItem(NEWSLETTER_STATUS_KEY);
  if (status === "subscribed") {
    return false;
  }

  const cooldownRaw = storage.getItem(NEWSLETTER_COOLDOWN_KEY);
  const cooldown = cooldownRaw ? Number(cooldownRaw) : 0;
  if (Number.isFinite(cooldown) && cooldown > nowMs) {
    return false;
  }

  return true;
}

export function setNewsletterStatus(storage: Storage, status: NewsletterStatus, nowMs: number) {
  storage.setItem(NEWSLETTER_STATUS_KEY, status);
  const sevenDaysMs = 7 * 24 * 60 * 60 * 1000;
  storage.setItem(NEWSLETTER_COOLDOWN_KEY, String(nowMs + sevenDaysMs));
}

export function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}
