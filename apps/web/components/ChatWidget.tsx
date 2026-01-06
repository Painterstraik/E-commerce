"use client";

import { useState } from "react";
import { Bot } from "lucide-react";

const FAQ = [
  {
    q: "Welche GPU passt?",
    a: "Fuer Gaming empfehlen wir GPUs der 70er Klasse, fuer Creator mehr VRAM. Sag uns dein Budget."
  },
  {
    q: "Wie reinige ich...?",
    a: "Nutze Druckluft in kurzen Stoe?en, Isopropanol fuer Oberflaechen und ein antistatisches Tuch."
  },
  {
    q: "Versand/Retoure",
    a: "Versand in 2-4 Werktagen. Rueckgabe innerhalb von 30 Tagen."
  }
];

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(FAQ[0]);

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {open && (
        <div className="mb-3 w-72 rounded-2xl border border-white/10 bg-bubble/90 p-4 shadow-glow">
          <h4 className="font-display text-sm">Bubble Bot</h4>
          <p className="mt-2 text-xs text-muted">{active.a}</p>
          <div className="mt-4 grid gap-2">
            {FAQ.map((item) => (
              <button
                key={item.q}
                onClick={() => setActive(item)}
                className="rounded-lg border border-white/10 px-3 py-2 text-left text-xs text-muted hover:text-white"
              >
                {item.q}
              </button>
            ))}
          </div>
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
