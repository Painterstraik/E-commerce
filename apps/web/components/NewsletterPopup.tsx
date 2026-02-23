"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  getPopupDelaySeconds,
  isValidEmail,
  setNewsletterStatus,
  shouldShowNewsletterPopup
} from "@/lib/newsletter/popup";

export function NewsletterPopup() {
  const [visible, setVisible] = useState(false);
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const nowMs = Date.now();
    if (!shouldShowNewsletterPopup(window.localStorage, nowMs)) {
      return;
    }

    const delay = getPopupDelaySeconds() * 1000;
    const timeoutId = window.setTimeout(() => {
      const currentNow = Date.now();
      if (shouldShowNewsletterPopup(window.localStorage, currentNow)) {
        setVisible(true);
      }
    }, delay);

    return () => window.clearTimeout(timeoutId);
  }, []);

  function handleClose() {
    setNewsletterStatus(window.localStorage, "dismissed", Date.now());
    setVisible(false);
  }

  async function handleSubmit() {
    setStatus(null);

    if (!isValidEmail(email)) {
      setStatus("Bitte eine gultige Email eingeben.");
      return;
    }

    if (!consent) {
      setStatus("Bitte Consent bestatigen.");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch("/api/newsletter/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, consent })
      });

      if (!response.ok) {
        setStatus("Anmeldung fehlgeschlagen. Bitte erneut versuchen.");
        return;
      }

      setNewsletterStatus(window.localStorage, "subscribed", Date.now());
      setStatus("Danke, du bist angemeldet.");
      setVisible(false);
    } finally {
      setLoading(false);
    }
  }

  if (!visible) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/45 p-4 md:items-center">
      <div className="w-full max-w-md rounded-2xl border border-black/10 bg-white p-6 shadow-soft">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="inline-flex rounded-full bg-primary/10 px-2 py-1 text-[11px] font-semibold text-primary">
              Exklusiver Vorteil
            </p>
            <h3 className="mt-2 font-display text-xl">Sichere dir einen Newsletter-Vorteil</h3>
            <p className="mt-1 text-sm text-muted">
              Melde dich an und erhalte exklusive Angebote sowie einen geldwerten Vorteil fur
              deine Shopping Experience.
            </p>
          </div>
          <button
            type="button"
            onClick={handleClose}
            className="rounded-full border border-black/10 px-2 py-1 text-xs"
            aria-label="Newsletter schliessen"
          >
            X
          </button>
        </div>

        <div className="mt-4 space-y-3">
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="Deine Email"
            className="w-full rounded-lg border border-black/15 px-3 py-2 text-sm"
          />
          <label className="flex items-start gap-2 text-xs text-muted">
            <input
              type="checkbox"
              checked={consent}
              onChange={(event) => setConsent(event.target.checked)}
              className="mt-0.5"
            />
            Ich stimme zu, Newsletter per Email zu erhalten.
          </label>
          <Button type="button" onClick={handleSubmit} disabled={loading} className="w-full">
            {loading ? "Sende..." : "Vorteil sichern"}
          </Button>
          {status && <p className="text-xs text-muted">{status}</p>}
        </div>
      </div>
    </div>
  );
}
