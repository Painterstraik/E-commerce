"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { toBackgroundImageStyle } from "@/lib/backgroundImage";

const slides = [
  {
    title: "Aurora Gaming X",
    subtitle: "RTX 4070 + Ryzen 7 7800X3D",
    price: "ab 1.799 EUR",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80"
  },
  {
    title: "Creator Studio Z",
    subtitle: "RTX 4080 + Ryzen 9 7900X",
    price: "ab 2.399 EUR",
    image:
      "https://images.unsplash.com/photo-1527430253228-e93688616381?auto=format&fit=crop&w=1200&q=80"
  },
  {
    title: "Office Silent S",
    subtitle: "Leise, effizient, kompakt",
    price: "ab 899 EUR",
    image:
      "https://images.unsplash.com/photo-1517433456452-f9633a875f6f?auto=format&fit=crop&w=1200&q=80"
  }
];

export function HeroSlider() {
  const [index, setIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(id);
  }, [isPaused]);

  return (
    <section
      className="relative overflow-hidden bg-ink text-white"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div
        className="flex will-change-transform transition-transform duration-[1100ms] ease-[cubic-bezier(0.45,0.05,0.15,0.95)]"
        style={{ transform: `translate3d(-${index * 100}%, 0, 0)` }}
      >
        {slides.map((slide, i) => (
          <article key={slide.title} className="relative min-w-full overflow-hidden">
            <div
              className="absolute inset-0 bg-cover bg-center opacity-40 transition-transform duration-1000 ease-out"
              style={{
                ...toBackgroundImageStyle(slide.image),
                transform: i === index ? "scale(1.02)" : "scale(1.06)"
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-ink/85 via-ink/65 to-ink/35" />
            <div className="relative container grid min-h-[420px] items-center gap-10 py-16 md:grid-cols-[1.1fr,1fr]">
              <div
                className={`transition-all duration-500 ${
                  i === index ? "translate-y-0 opacity-100" : "translate-y-2 opacity-90"
                }`}
              >
                <p className="text-sm text-white/70">Konfigurationen</p>
                <h1 className="mt-3 font-display text-4xl leading-tight md:text-5xl">
                  {slide.title}
                </h1>
                <p className="mt-2 text-white/70">{slide.subtitle}</p>
                <p className="mt-4 text-lg text-white">{slide.price}</p>
                <div className="mt-6 flex gap-3">
                  <Button asChild>
                    <Link href="/products">Jetzt shoppen</Link>
                  </Button>
                  <Button
                    variant="outline"
                    className="border-white/50 text-white hover:bg-white/10"
                    asChild
                  >
                    <Link href="/products">Mehr erfahren</Link>
                  </Button>
                </div>
              </div>
              <div className="hidden md:block" />
            </div>
          </article>
        ))}
      </div>

      <div className="pointer-events-none absolute bottom-6 left-0 right-0">
        <div className="container pointer-events-auto">
          <div className="flex gap-2">
            {slides.map((slide, i) => (
              <button
                key={slide.title}
                onClick={() => setIndex(i)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === index ? "w-10 bg-primary" : "w-6 bg-white/35 hover:bg-white/55"
                }`}
                aria-label={`Slide ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
