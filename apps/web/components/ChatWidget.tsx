"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Bot, Maximize2, Minimize2, SendHorizontal, X } from "lucide-react";
import { helpTopics, type HelpTopic } from "@/lib/helpTopics";
import styles from "./ChatWidget.module.css";

type ChatMessage = {
  id: string;
  role: "bot" | "user";
  text: string;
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

function QuickReplies({ topics, onSelect }: { topics: HelpTopic[]; onSelect: (topic: HelpTopic) => void }) {
  return (
    <div className={styles.quickReplies}>
      {topics.map((topic) => (
        <button
          key={topic.id}
          type="button"
          className={styles.quickReplyChip}
          onClick={() => onSelect(topic)}
        >
          {topic.shortLabel}
        </button>
      ))}
    </div>
  );
}

function normalize(text: string) {
  return text.toLowerCase().replace(/[^a-z0-9äöüß\s-]/gi, " ").trim();
}

function scoreTopic(topic: HelpTopic, query: string) {
  const q = normalize(query);
  if (!q) return 0;
  const tokens = q.split(/\s+/).filter(Boolean);
  let score = 0;
  const title = normalize(topic.title);
  const answer = normalize(topic.answerMarkdown);
  const tags = topic.tags.join(" ");
  tokens.forEach((token) => {
    if (title.includes(token)) score += 5;
    if (tags.includes(token)) score += 3;
    if (answer.includes(token)) score += 1;
  });
  return score;
}

function getFallbackSuggestions(query: string) {
  const ranked = [...helpTopics]
    .map((topic) => ({ topic, score: scoreTopic(topic, query) }))
    .sort((a, b) => b.score - a.score)
    .map((entry) => entry.topic);
  const withScore = ranked.slice(0, 3);
  if (!withScore.length) {
    return helpTopics.slice(0, 3);
  }
  return withScore;
}

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [maximized, setMaximized] = useState(false);
  const [input, setInput] = useState("");
  const [showInitialChoices, setShowInitialChoices] = useState(true);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const inputRef = useRef<HTMLTextAreaElement | null>(null);
  const quickTopics = useMemo(() => helpTopics, []);

  useEffect(() => {
    if (!open) return;
    closeButtonRef.current?.focus();
    inputRef.current?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  useEffect(() => {
    if (open && messages.length === 0) {
      setShowInitialChoices(true);
    }
  }, [open, messages.length]);

  function replyWithTopic(topic: HelpTopic, prompt: string) {
    setMessages((prev) => [
      ...prev,
      createMessage("user", prompt),
      createMessage("bot", topic.answerMarkdown)
    ]);
  }

  function handleQuickReply(topic: HelpTopic) {
    setShowInitialChoices(false);
    replyWithTopic(topic, topic.title);
  }

  function handleSubmit() {
    const message = input.trim();
    if (!message) return;
    setShowInitialChoices(false);
    setInput("");

    const ranked = [...helpTopics]
      .map((topic) => ({ topic, score: scoreTopic(topic, message) }))
      .sort((a, b) => b.score - a.score);
    const best = ranked[0];

    if (best && best.score > 0) {
      setMessages((prev) => [
        ...prev,
        createMessage("user", message),
        createMessage("bot", best.topic.answerMarkdown)
      ]);
      return;
    }

    const suggestions = getFallbackSuggestions(message);
    const suggestionText = suggestions.map((topic, index) => `${index + 1}. ${topic.title}`).join("\n");
    setMessages((prev) => [
      ...prev,
      createMessage("user", message),
      createMessage(
        "bot",
        `Dazu habe ich noch keinen eindeutigen Treffer gefunden.\nKannst du dein Anliegen etwas praezisieren?\n\nPassende Hilfethemen:\n${suggestionText}`
      )
    ]);
  }

  return (
    <div className={styles.widgetRoot}>
      {open && (
        <section
          id="chat-panel"
          className={`${styles.chatPanel} ${maximized ? styles.chatPanelMax : ""}`}
          aria-label="Chatbot"
        >
          <header className={styles.header}>
            <button type="button" className={styles.iconButton} aria-label="Chat minimieren" onClick={() => setOpen(false)}>
              <Minimize2 size={16} />
            </button>
            <div className={styles.headerTitle}>Hilfe</div>
            <div className={styles.headerActions}>
              <button
                type="button"
                onClick={() => setMaximized((value) => !value)}
                className={styles.iconButton}
                aria-label={maximized ? "Chat verkleinern" : "Chat vergroessern"}
              >
                <Maximize2 size={16} />
              </button>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => setOpen(false)}
                className={styles.iconButton}
                aria-label="Chat schliessen"
              >
                <X size={16} />
              </button>
            </div>
          </header>

          <div className={styles.greeting}>
            <p className={styles.greetingLead}>Hallo,</p>
            <p className={styles.greetingTitle}>wie kann ich Ihnen heute helfen?</p>
          </div>

          {showInitialChoices && messages.length === 0 && (
            <QuickReplies topics={quickTopics} onSelect={handleQuickReply} />
          )}

          <MessageList messages={messages} />

          <div className={styles.inputWrap}>
            <label htmlFor="chat-input" className="sr-only">
              Ihre Nachricht
            </label>
            <textarea
              id="chat-input"
              ref={inputRef}
              value={input}
              onChange={(event) => {
                const value = event.target.value;
                setInput(value);
                if (value.trim().length > 0) {
                  setShowInitialChoices(false);
                }
              }}
              placeholder="Ihre Nachricht"
              className={styles.messageInput}
              rows={1}
              onKeyDown={(event) => {
                if (event.key === "Enter" && !event.shiftKey) {
                  event.preventDefault();
                  handleSubmit();
                }
              }}
            />
            <button type="button" onClick={handleSubmit} className={styles.sendButton} aria-label="Nachricht senden">
              <SendHorizontal size={18} />
            </button>
          </div>

          <p className={styles.disclaimer}>Dieser Chat ist KI-gestuetzt und kann Fehler enthalten.</p>
        </section>
      )}

      {!open && (
        <button
          type="button"
          onClick={() => {
            setOpen((value) => !value);
            setMaximized(false);
          }}
          className={styles.launcher}
          aria-expanded={open}
          aria-controls="chat-panel"
          aria-label="Chatbot"
        >
          <Bot size={20} />
        </button>
      )}
    </div>
  );
}
