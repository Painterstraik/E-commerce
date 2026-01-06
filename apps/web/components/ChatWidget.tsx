"use client";

import { useState } from "react";
import { Bot } from "lucide-react";

const FAQ_CATEGORIES = [
  {
    key: "kauf",
    label: "Kaufberatung",
    items: [
      {
        q: "Welchen PC brauche ich wann?",
        a: "Gaming: starke GPU, Creator: mehr Kerne + RAM, Office: leiser und effizient."
      },
      {
        q: "Welche GPU passt zu meinem Budget?",
        a: "1080p: Mittelklasse, 1440p: obere Mittelklasse, 4K: High-End."
      },
      {
        q: "Wie viel RAM brauche ich?",
        a: "Gaming: 32GB, Creator/Workstation: 64GB oder mehr."
      }
    ]
  },
  {
    key: "service",
    label: "Service",
    items: [
      {
        q: "Was ist die Lieferzeit?",
        a: "In der Regel 2-4 Werktage, bei Konfigurationen kann es laenger dauern."
      },
      {
        q: "Garantie und Support?",
        a: "3 Jahre Garantie und lebenslanger Support sind inklusive."
      },
      {
        q: "Rueckgabe moeglich?",
        a: "Ja, 30 Tage Rueckgaberecht."
      }
    ]
  },
  {
    key: "pflege",
    label: "Pflege",
    items: [
      {
        q: "Reinigung: Wie gehe ich vor?",
        a: "Druckluft kurz stossen, Filter reinigen, Isopropanol fuer Oberflaechen."
      },
      {
        q: "Ist der PC vormontiert?",
        a: "Ja, alle Systeme werden aufgebaut, getestet und startklar geliefert."
      },
      {
        q: "Kann ich upgraden?",
        a: "Ja, wir beraten bei GPU/CPU/RAM Upgrades."
      }
    ]
  }
];

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState(FAQ_CATEGORIES[0]);
  const [active, setActive] = useState(FAQ_CATEGORIES[0].items[0]);

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {open && (
        <div className="mb-3 w-72 rounded-2xl border border-white/10 bg-bubble/90 p-4 shadow-glow">
          <h4 className="font-display text-sm">Bubble Bot</h4>
          <p className="mt-2 text-xs text-muted">{active.a}</p>
          <div className="mt-4 grid gap-2">
            <div className="flex flex-wrap gap-2">
              {FAQ_CATEGORIES.map((category) => (
                <button
                  key={category.key}
                  onClick={() => {
                    setActiveCategory(category);
                    setActive(category.items[0]);
                  }}
                  className={`rounded-full border px-3 py-1 text-xs ${
                    activeCategory.key === category.key
                      ? "border-white/40 text-white"
                      : "border-white/10 text-muted"
                  }`}
                >
                  {category.label}
                </button>
              ))}
            </div>
            {activeCategory.items.map((item) => (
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
