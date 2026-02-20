"use client";

import { useMemo, useState } from "react";
import { Bot, ChevronLeft, X } from "lucide-react";
import { CHAT_GUIDES, QUICK_REPLIES, type GuideId } from "@/lib/chatbot/guides";

type ResultPayload = {
  type: "products" | "followup" | "troubleshooting" | "no-results";
  message?: string;
  products?: Array<{ slug: string; name: string; price: number; stock: number; summary: string }>;
  safetyNotes?: string[];
  checklist?: string[];
};

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [activeGuideId, setActiveGuideId] = useState<GuideId | null>(null);
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [result, setResult] = useState<ResultPayload | null>(null);
  const [loading, setLoading] = useState(false);

  const activeGuide = activeGuideId ? CHAT_GUIDES[activeGuideId] : null;
  const currentStep = useMemo(() => activeGuide?.steps[stepIndex] ?? null, [activeGuide, stepIndex]);

  async function logTelemetry(event: "guide_start" | "search_failed", guideId: GuideId) {
    await fetch("/api/chatbot/telemetry", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ event, guideId })
    }).catch(() => null);
  }

  function startGuide(guideId: GuideId) {
    setActiveGuideId(guideId);
    setStepIndex(0);
    setAnswers({});
    setResult(null);
    void logTelemetry("guide_start", guideId);
  }

  async function runGuide(finalAnswers: Record<string, string>) {
    if (!activeGuideId) return;
    setLoading(true);
    setResult(null);

    try {
      const response = await fetch("/api/chatbot/query", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ guideId: activeGuideId, answers: finalAnswers })
      });
      const payload = (await response.json()) as ResultPayload;
      setResult(payload);
      if (payload.type === "no-results") {
        void logTelemetry("search_failed", activeGuideId);
      }
    } finally {
      setLoading(false);
    }
  }

  function handleStepSelect(value: string) {
    if (!currentStep?.field) return;

    const nextAnswers = { ...answers, [currentStep.field]: value };
    setAnswers(nextAnswers);

    if (!activeGuide) {
      return;
    }

    const isLastStep = stepIndex >= activeGuide.steps.length - 1;
    if (isLastStep) {
      void runGuide(nextAnswers);
      return;
    }

    setStepIndex((value) => value + 1);
  }

  function goBack() {
    setResult(null);
    setStepIndex((value) => Math.max(0, value - 1));
  }

  function cancelGuide() {
    setActiveGuideId(null);
    setStepIndex(0);
    setAnswers({});
    setResult(null);
    setLoading(false);
  }

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {open && (
        <div className="mb-3 w-[22rem] rounded-2xl border border-white/10 bg-bubble/95 p-4 shadow-glow">
          <div className="flex items-center justify-between">
            <h4 className="font-display text-sm">Bubble Bot</h4>
            {activeGuide && (
              <button
                onClick={cancelGuide}
                className="rounded-full border border-white/20 p-1 text-white/80"
                aria-label="Guide abbrechen"
              >
                <X size={14} />
              </button>
            )}
          </div>

          {!activeGuide && (
            <>
              <p className="mt-2 text-xs text-muted">
                Wahlen starten: Reinigungsmittel, PC-Upgrades, Kompatibilitat oder Troubleshooting.
              </p>
              <div className="mt-3 grid gap-2">
                {QUICK_REPLIES.map((item) => (
                  <button
                    key={item.guideId}
                    onClick={() => startGuide(item.guideId)}
                    className="rounded-lg border border-white/10 px-3 py-2 text-left text-xs text-muted hover:text-white"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </>
          )}

          {activeGuide && currentStep && !result && (
            <div className="mt-3">
              <p className="text-xs text-white/90">{activeGuide.title}</p>
              <p className="mt-1 text-xs text-muted">{currentStep.prompt}</p>
              <div className="mt-3 grid gap-2">
                {currentStep.options?.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => handleStepSelect(option.value)}
                    className="rounded-lg border border-white/10 px-3 py-2 text-left text-xs text-muted hover:text-white"
                  >
                    {option.label}
                  </button>
                ))}
              </div>
              <div className="mt-3 flex items-center justify-between">
                <button
                  onClick={goBack}
                  disabled={stepIndex === 0}
                  className="inline-flex items-center gap-1 text-xs text-muted disabled:opacity-40"
                >
                  <ChevronLeft size={12} /> Zuruck
                </button>
                <span className="text-[10px] text-muted">
                  Schritt {stepIndex + 1}/{activeGuide.steps.length}
                </span>
              </div>
            </div>
          )}

          {loading && <p className="mt-3 text-xs text-muted">Suche passende Produkte...</p>}

          {result && (
            <div className="mt-3 space-y-2">
              {result.message && <p className="text-xs text-muted">{result.message}</p>}

              {result.products?.map((product) => (
                <div key={product.slug} className="rounded-lg border border-white/10 p-2">
                  <p className="text-xs text-white">{product.name}</p>
                  <p className="text-[11px] text-muted">{product.summary}</p>
                  <p className="text-[11px] text-primary">{product.price} EUR</p>
                </div>
              ))}

              {result.safetyNotes && (
                <div className="rounded-lg border border-white/10 p-2">
                  <p className="text-xs text-white">Sicherheit</p>
                  {result.safetyNotes.map((note) => (
                    <p key={note} className="text-[11px] text-muted">
                      - {note}
                    </p>
                  ))}
                </div>
              )}

              {result.checklist && (
                <div className="rounded-lg border border-white/10 p-2">
                  <p className="text-xs text-white">Checkliste</p>
                  {result.checklist.map((item) => (
                    <p key={item} className="text-[11px] text-muted">
                      - {item}
                    </p>
                  ))}
                </div>
              )}

              <div className="flex items-center justify-between pt-1">
                <button onClick={cancelGuide} className="text-xs text-muted">
                  Abbrechen
                </button>
                <button
                  onClick={() => activeGuideId && startGuide(activeGuideId)}
                  className="text-xs text-primary"
                >
                  Neu starten
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      <button
        onClick={() => setOpen((value) => !value)}
        className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-white shadow-glow"
        aria-label="Chatbot"
      >
        <Bot size={20} />
      </button>
    </div>
  );
}
