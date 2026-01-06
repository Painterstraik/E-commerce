"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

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

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(id);
  }, []);

  const slide = slides[index];

  return (
    <section className="relative overflow-hidden bg-ink text-white">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-40"
        style={{ backgroundImage: `url(${slide.image})` }}
      />
      <div className="relative container grid gap-10 py-16 md:grid-cols-[1.1fr,1fr]">
        <div>
          <p className="text-sm text-white/70">Konfigurationen</p>
          <h1 className="mt-3 font-display text-4xl leading-tight md:text-5xl">
            {slide.title}
          </h1>
          <p className="mt-2 text-white/70">{slide.subtitle}</p>
          <p className="mt-4 text-lg text-primary">{slide.price}</p>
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
          <div className="mt-6 flex gap-2">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                className={`h-2 w-8 rounded-full ${
                  i === index ? "bg-primary" : "bg-white/30"
                }`}
              />
            ))}
          </div>
        </div>
        <div className="hidden md:block" />
      </div>
    </section>
  );
}
