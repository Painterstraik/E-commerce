"use client";

import { useEffect, useRef, useState } from "react";

const SECRET_SEQUENCE = [
  "arrowup",
  "arrowup",
  "arrowdown",
  "arrowdown",
  "arrowleft",
  "arrowright",
  "arrowleft",
  "arrowright",
  "b",
  "a"
] as const;

export function EasterEggReveal() {
  const [visible, setVisible] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const progressRef = useRef(0);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const key = event.key.toLowerCase();
      const expected = SECRET_SEQUENCE[progressRef.current];

      if (key === expected) {
        progressRef.current += 1;

        if (progressRef.current === SECRET_SEQUENCE.length) {
          progressRef.current = 0;
          setVisible(true);

          if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
          }
          timeoutRef.current = setTimeout(() => {
            setVisible(false);
          }, 6000);
        }
        return;
      }

      progressRef.current = key === SECRET_SEQUENCE[0] ? 1 : 0;
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  return (
    <div
      className={`pointer-events-none fixed bottom-6 left-1/2 z-[70] -translate-x-1/2 transition-all duration-500 ${
        visible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
      }`}
      aria-live="polite"
    >
      <div className="rounded-xl border border-primary/35 bg-white/95 px-5 py-3 text-center shadow-[0_10px_30px_rgba(15,23,42,0.18)] backdrop-blur">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-primary/80">
          Easter Egg Gefunden
        </p>
        <p className="mt-1 text-sm font-black text-ink">
          Erstellt von <span className="text-primary">JP-Projects</span>
        </p>
      </div>
    </div>
  );
}
