"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Bot, ChevronLeft, X } from "lucide-react";
import { CHAT_GUIDES, QUICK_REPLIES, type GuideId } from "@/lib/chatbot/guides";
import styles from "./ChatWidget.module.css";

type ResultPayload = {
  type: "products" | "followup" | "troubleshooting" | "no-results";
  message?: string;
  products?: Array<{ slug: string; name: string; price: number; stock: number; summary: string }>;
  safetyNotes?: string[];
  checklist?: string[];
};

type ChatMessage = {
  id: string;
  role: "bot" | "user";
  text: string;
};

type ReplyOption = {
  label: string;
  value: string;
};

function createMessage(role: ChatMessage["role"], text: string): ChatMessage {
  return { id: `${Date.now()}-${Math.random()}`, role, text };
}

function MessageBubble({ message }: { message: ChatMessage }) {
  const bubbleClass = message.role === "bot" ? styles.botBubble : styles.userBubble;
  const rowClass = message.role === "bot" ? styles.botRow : styles.userRow;

  return (
    <div className={`${styles.messageRow} ${rowClass}`}>
      <div className={`${styles.bubble} ${bubbleClass}`}>{message.text}</div>
    </div>
  );
}

function MessageList({ messages }: { messages: ChatMessage[] }) {
  const listRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const node = listRef.current;
    if (!node) return;
    node.scrollTo({ top: node.scrollHeight, behavior: "smooth" });
  }, [messages]);

  return (
    <div ref={listRef} className={styles.messageList}>
      {messages.map((message) => (
        <MessageBubble key={message.id} message={message} />
      ))}
    </div>
  );
}

function QuickReplies({
  options,
  onSelect,
  disabled,
  selectedValue
}: {
  options: ReplyOption[];
  onSelect: (option: ReplyOption) => void;
  disabled?: boolean;
  selectedValue?: string | null;
}) {
  return (
    <div className={styles.quickReplies}>
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          disabled={disabled}
          aria-pressed={selectedValue === option.value}
          className={`${styles.quickReplyChip} ${
            selectedValue === option.value ? styles.quickReplyChipSelected : ""
          }`}
          onClick={() => onSelect(option)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

export function ChatWidget() {
  const nudgeMessage = "Wenn du Hilfe brauchst, frag mich einfach.";
  const [open, setOpen] = useState(false);
  const [showNudge, setShowNudge] = useState(false);
  const [nudgeText, setNudgeText] = useState("");
  const [activeGuideId, setActiveGuideId] = useState<GuideId | null>(null);
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [selectedEntryGuide, setSelectedEntryGuide] = useState<GuideId | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([
    createMessage(
      "bot",
      "Hi, ich helfe dir bei PC-Upgrade, Kompatibilitat, Troubleshooting und Reinigungsmitteln."
    )
  ]);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const nudgeShownRef = useRef(false);

  const activeGuide = activeGuideId ? CHAT_GUIDES[activeGuideId] : null;
  const currentStep = useMemo(() => activeGuide?.steps[stepIndex] ?? null, [activeGuide, stepIndex]);

  useEffect(() => {
    if (!open) return;
    setShowNudge(false);
    closeButtonRef.current?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  useEffect(() => {
    if (open || nudgeShownRef.current) return;
    const showTimer = setTimeout(() => {
      nudgeShownRef.current = true;
      setShowNudge(true);
    }, 14000);
    return () => clearTimeout(showTimer);
  }, [open]);

  useEffect(() => {
    if (!showNudge) return;
    const hideTimer = setTimeout(() => {
      setShowNudge(false);
    }, 7600);
    return () => clearTimeout(hideTimer);
  }, [showNudge]);

  useEffect(() => {
    if (!showNudge) {
      setNudgeText("");
      return;
    }

    let index = 0;
    const typeTimer = setInterval(() => {
      index += 1;
      setNudgeText(nudgeMessage.slice(0, index));
      if (index >= nudgeMessage.length) {
        clearInterval(typeTimer);
      }
    }, 35);

    return () => clearInterval(typeTimer);
  }, [showNudge, nudgeMessage]);

  async function logTelemetry(event: "guide_start" | "search_failed", guideId: GuideId) {
    await fetch("/api/chatbot/telemetry", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ event, guideId })
    }).catch(() => null);
  }

  function startGuide(guideId: GuideId, label: string) {
    const firstPrompt = CHAT_GUIDES[guideId].steps[0]?.prompt;
    setActiveGuideId(guideId);
    setStepIndex(0);
    setAnswers({});
    setSelectedEntryGuide(guideId);
    setLoading(false);
    setMessages((prev) => [
      ...prev,
      createMessage("user", label),
      ...(firstPrompt ? [createMessage("bot", firstPrompt)] : [])
    ]);
    void logTelemetry("guide_start", guideId);
  }

  async function runGuide(finalAnswers: Record<string, string>) {
    if (!activeGuideId) return;
    setLoading(true);
    setMessages((prev) => [...prev, createMessage("bot", "Ich suche passende Ergebnisse...")]);

    try {
      const response = await fetch("/api/chatbot/query", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ guideId: activeGuideId, answers: finalAnswers })
      });
      const payload = (await response.json()) as ResultPayload;

      const nextMessages: ChatMessage[] = [];
      if (payload.message) {
        nextMessages.push(createMessage("bot", payload.message));
      }
      payload.products?.forEach((product) => {
        nextMessages.push(
          createMessage(
            "bot",
            `${product.name}\n${product.summary}\n${product.price} EUR | Lager: ${product.stock}`
          )
        );
      });
      payload.safetyNotes?.forEach((note) => nextMessages.push(createMessage("bot", `Sicherheit: ${note}`)));
      payload.checklist?.forEach((item) => nextMessages.push(createMessage("bot", `Check: ${item}`)));

      if (!nextMessages.length) {
        nextMessages.push(createMessage("bot", "Dafur habe ich gerade kein klares Ergebnis."));
      }

      setMessages((prev) => [...prev, ...nextMessages]);

      if (payload.type === "no-results") {
        void logTelemetry("search_failed", activeGuideId);
      }
    } finally {
      setLoading(false);
    }
  }

  function handleStepSelect(option: ReplyOption) {
    if (!currentStep?.field) return;

    const nextAnswers = { ...answers, [currentStep.field]: option.value };
    const isLastStep = Boolean(activeGuide && stepIndex >= activeGuide.steps.length - 1);

    setAnswers(nextAnswers);
    setMessages((prev) => [...prev, createMessage("user", option.label)]);

    if (isLastStep) {
      void runGuide(nextAnswers);
      return;
    }

    const nextStep = activeGuide?.steps[stepIndex + 1];
    setStepIndex((value) => value + 1);
    if (nextStep) {
      setMessages((prev) => [...prev, createMessage("bot", nextStep.prompt)]);
    }
  }

  function goBack() {
    setStepIndex((value) => Math.max(0, value - 1));
    const previousStep = activeGuide?.steps[Math.max(0, stepIndex - 1)];
    if (previousStep) {
      setMessages((prev) => [...prev, createMessage("bot", `Zuruck zu: ${previousStep.prompt}`)]);
    }
  }

  function cancelGuide() {
    setActiveGuideId(null);
    setStepIndex(0);
    setAnswers({});
    setSelectedEntryGuide(null);
    setLoading(false);
    setMessages((prev) => [...prev, createMessage("bot", "Guide abgebrochen. Du kannst direkt neu starten.")]);
  }

  const entryReplies: ReplyOption[] = QUICK_REPLIES.map((item) => ({
    label: item.label,
    value: item.guideId
  }));
  const stepReplies: ReplyOption[] =
    currentStep?.options?.map((option) => ({ label: option.label, value: option.value })) ?? [];

  return (
    <div className={styles.widgetRoot}>
      {open && (
        <section id="chat-panel" className={styles.chatPanel} aria-label="Chatbot">
          <header className={styles.header}>
            <div className={styles.headerTitle}>Bubble Bot</div>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={() => setOpen(false)}
              className={styles.iconButton}
              aria-label="Chat schliessen"
            >
              <X size={14} />
            </button>
          </header>

          <MessageList messages={messages} />

          {!activeGuide && (
            <QuickReplies
              options={entryReplies}
              selectedValue={selectedEntryGuide}
              onSelect={(option) => startGuide(option.value as GuideId, option.label)}
            />
          )}

          {activeGuide && currentStep && (
            <>
              <QuickReplies
                options={stepReplies}
                selectedValue={currentStep.field ? answers[currentStep.field] : null}
                disabled={loading}
                onSelect={handleStepSelect}
              />

              <footer className={styles.footerBar}>
                <button
                  type="button"
                  onClick={goBack}
                  disabled={stepIndex === 0 || loading}
                  className={styles.footerButton}
                >
                  <ChevronLeft size={13} /> Zuruck
                </button>
                <span className={styles.stepText}>
                  Schritt {stepIndex + 1}/{activeGuide.steps.length}
                </span>
                <button
                  type="button"
                  onClick={cancelGuide}
                  className={styles.footerButton}
                  disabled={loading}
                >
                  Abbrechen
                </button>
              </footer>
            </>
          )}
        </section>
      )}

      {showNudge && !open && (
        <div className={styles.launcherHint} role="status" aria-live="polite">
          <span className={styles.launcherHintText}>{nudgeText}</span>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className={styles.launcher}
        aria-expanded={open}
        aria-controls="chat-panel"
        aria-label="Chatbot"
      >
        <Bot size={20} />
      </button>
    </div>
  );
}
