import { isValidNewsletterEmail } from "../server/newsletter.ts";

export function validateSubscribePayload(input: { email?: string; consent?: boolean }) {
  const email = String(input.email || "").trim().toLowerCase();
  if (!isValidNewsletterEmail(email)) {
    return { ok: false as const, error: "Ungultige Email" };
  }
  if (!input.consent) {
    return { ok: false as const, error: "Consent erforderlich" };
  }
  return { ok: true as const, email };
}

export function isDuplicateConflict(message: string) {
  return message.toLowerCase().includes("duplicate") || message.toLowerCase().includes("unique");
}
