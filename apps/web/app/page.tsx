"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatedSection } from "@/components/AnimatedSection";
import { Button } from "@/components/ui/button";
import { HeroSlider } from "@/components/HeroSlider";

const highlights = [
  {
    strong: "30 Tage",
    text: "Rückgaberecht ohne Risiko und ohne komplizierte Bedingungen"
  },
  {
    strong: "3 Jahre",
    text: "Garantie auf deine Konfiguration inklusive schneller Abwicklung"
  },
  {
    strong: "Lebenslanger Support",
    text: "durch unser Team bei Fragen, Upgrades und Wartung"
  },
  {
    strong: "0% Finanzierung",
    text: "für flexible Raten und planbare monatliche Kosten"
  },
  {
    strong: "Sicher verpackter Versand",
    text: "mit Tracking und transparentem Lieferstatus"
  },
  {
    strong: "Persönliche Beratung",
    text: "vor und nach dem Kauf für die passende Auswahl"
  }
];
const tickerChunk = [
  ...highlights,
  ...highlights,
  ...highlights,
  ...highlights,
  ...highlights,
  ...highlights,
  ...highlights,
  ...highlights
];
const tickerHighlights = [...tickerChunk, ...tickerChunk];

const latestConfigs = [
  {
    title: "Nova Strike 2024",
    desc: "RTX 4070 Super, 32GB DDR5, 2TB NVMe.",
    price: "1.899 EUR",
    image:
      "https://images.unsplash.com/photo-1527430253228-e93688616381?auto=format&fit=crop&w=900&q=80"
  },
  {
    title: "Creator Forge Z",
    desc: "Ryzen 9, 64GB RAM, leiser Airflow.",
    price: "2.499 EUR",
    image:
      "https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=900&q=80"
  },
  {
    title: "Office Breeze",
    desc: "Kompakt, leise, energieeffizient.",
    price: "899 EUR",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80"
  }
];

const guides = [
  {
    slug: "pc-pflege",
    title: "User Guide: PC Pflege",
    desc: "So hältst du dein System sauber und schnell.",
    image:
      "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=700&q=80"
  },
  {
    slug: "komponentenwahl",
    title: "FAQ: Komponentenwahl",
    desc: "Welche GPU passt zu deinem Budget?",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=700&q=80"
  },
  {
    slug: "kabelmanagement",
    title: "Guide: Kabelmanagement",
    desc: "Clean Builds in 30 Minuten.",
    image:
      "https://images.unsplash.com/photo-1517433456452-f9633a875f6f?auto=format&fit=crop&w=700&q=80"
  }
];

const accessories = [
  {
    name: "CryoClean Air Blast",
    price: "12,90 EUR",
    image:
      "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=400&q=80"
  },
  {
    name: "PureIso 99",
    price: "7,90 EUR",
    image:
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=400&q=80"
  },
  {
    name: "StaticSafe Brush Set",
    price: "11,50 EUR",
    image:
      "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=400&q=80"
  },
  {
    name: "DustGuard Vacuum Mini",
    price: "24,90 EUR",
    image:
      "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=400&q=80"
  }
];

const reviews = [
  {
    name: "Georg Graf",
    text: "Top Build, schneller Versand und sauberer Support.",
    rating: 5
  },
  {
    name: "Miriam K.",
    text: "Leiser PC, perfekte Beratung. Werde wieder bestellen.",
    rating: 5
  },
  {
    name: "Lukas P.",
    text: "Preis-Leistung sehr gut, schneller Check-out.",
    rating: 4
  },
  {
    name: "Sophie W.",
    text: "Setup kam sauber verpackt und sofort einsatzbereit.",
    rating: 5
  },
  {
    name: "Daniel R.",
    text: "Gute Beratung bei Komponenten, Build sieht top aus.",
    rating: 5
  },
  {
    name: "Nico S.",
    text: "Sehr leise unter Last, genau was ich wollte.",
    rating: 4
  },
  {
    name: "Aylin T.",
    text: "Reinigungskit ist mega praktisch, schneller Versand.",
    rating: 5
  },
  {
    name: "Jonas M.",
    text: "Konfigurator easy, Team hilft schnell bei Fragen.",
    rating: 5
  }
];

export default function HomePage() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<string | null>(null);
  const marqueeViewportRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const reviewsLoop = [...reviews, ...reviews];

  useEffect(() => {
    let rafId = 0;
    const updateFocus = () => {
      const viewport = marqueeViewportRef.current;
      if (viewport) {
        const viewportRect = viewport.getBoundingClientRect();
        const viewportCenter = viewportRect.left + viewportRect.width / 2;
        const maxDistance = viewportRect.width * 0.42;

        cardRefs.current.forEach((card) => {
          if (!card) return;
          const rect = card.getBoundingClientRect();
          const cardCenter = rect.left + rect.width / 2;
          const distance = Math.abs(cardCenter - viewportCenter);
          const focus = Math.max(0, 1 - distance / maxDistance);
          card.style.setProperty("--focus", focus.toFixed(3));
        });
      }
      rafId = requestAnimationFrame(updateFocus);
    };

    rafId = requestAnimationFrame(updateFocus);
    return () => cancelAnimationFrame(rafId);
  }, []);

  async function handleNewsletter() {
    setStatus(null);
    const res = await fetch("/api/newsletter", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email })
    });
    if (res.ok) {
      setStatus("Danke! Bitte Email bestätigen, falls nötig.");
      setEmail("");
    } else {
      setStatus("Bitte prüfe deine Email.");
    }
  }

  return (
    <div className="bg-hero-radial">
      <HeroSlider />

      <AnimatedSection className="ticker-band border-y border-primary/30 bg-primary py-3">
        <div className="overflow-hidden">
          <div className="ticker-track flex w-max items-center gap-8 whitespace-nowrap text-sm font-semibold italic text-white md:text-base">
            {tickerHighlights.map((item, index) => (
              <span key={`${item.strong}-${index}`} className="flex items-center gap-8">
                <span>
                  <strong className="font-black [font-weight:950] text-white">
                    {item.strong}
                  </strong>{" "}
                  {item.text}
                </span>
                <span className="text-white/65">|</span>
              </span>
            ))}
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="container py-10">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-2xl font-black tracking-tight md:text-3xl">
            Neueste Konfigurationen
          </h2>
          <Link href="/products" className="text-sm text-primary">
            Alle ansehen
          </Link>
        </div>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {latestConfigs.map((item) => (
            <div key={item.title} className="rounded-2xl bg-white p-6 shadow-soft">
              <div
                className="h-40 rounded-xl bg-cover bg-center"
                style={{ backgroundImage: `url(${item.image})` }}
              />
              <h3 className="mt-4 font-display text-lg">{item.title}</h3>
              <p className="mt-2 text-sm text-muted">{item.desc}</p>
              <p className="mt-3 text-sm text-primary">{item.price}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-sm text-muted">
          Frisch konfigurierte Systeme mit validierter Kompatibilität und Leistung.
        </p>
      </AnimatedSection>

      <AnimatedSection className="container py-10">
        <h2 className="font-display text-2xl font-black tracking-tight md:text-3xl">
          Guides & Artikel
        </h2>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {guides.map((guide) => (
            <div key={guide.title} className="rounded-2xl bg-white p-5 shadow-soft">
              <div
                className="h-40 rounded-xl bg-cover bg-center"
                style={{ backgroundImage: `url(${guide.image})` }}
              />
              <h3 className="mt-4 font-display text-lg">{guide.title}</h3>
              <p className="mt-2 text-sm text-muted">{guide.desc}</p>
              <Button className="mt-4" variant="outline" asChild>
                <Link href={`/guides/${guide.slug}`}>Weiterlesen</Link>
              </Button>
            </div>
          ))}
        </div>
      </AnimatedSection>

      <AnimatedSection className="container py-10">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-2xl font-black tracking-tight md:text-3xl">
            Zubehör: Reinigung
          </h2>
          <Link href="/products" className="text-sm text-primary">
            Mehr Zubehör
          </Link>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-4">
          {accessories.map((item) => (
            <div key={item.name} className="rounded-xl bg-white p-4 shadow-soft">
              <div
                className="h-28 rounded-lg bg-cover bg-center"
                style={{ backgroundImage: `url(${item.image})` }}
              />
              <p className="mt-3 text-sm">{item.name}</p>
              <p className="text-xs text-primary">{item.price}</p>
            </div>
          ))}
        </div>
      </AnimatedSection>

      <AnimatedSection className="container py-10">
        <h2 className="font-display text-2xl font-black tracking-tight md:text-3xl">
          Kundenstimmen
        </h2>
        <div ref={marqueeViewportRef} className="mt-6 overflow-hidden">
          <div className="marquee-track flex gap-4">
            {reviewsLoop.map((review, index) => (
              <div
                key={`${review.name}-${index}`}
                ref={(element) => {
                  cardRefs.current[index] = element;
                }}
                className="review-card rounded-2xl bg-white p-6 shadow-soft"
              >
                <div className="text-primary">{"*".repeat(review.rating)}</div>
                <p className="mt-3 text-sm">{review.text}</p>
                <p className="mt-4 text-xs text-muted">{review.name}</p>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="container py-12">
        <div className="rounded-2xl bg-white p-8 shadow-soft">
          <div className="grid gap-6 md:grid-cols-[1.2fr,1fr]">
            <div>
              <h2 className="font-display text-2xl font-black tracking-tight md:text-3xl">
                Newsletter
              </h2>
              <p className="mt-2 text-sm text-muted">
                Erhalte Updates zu neuen Konfigurationen, Angeboten und Guides.
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <div className="flex gap-2">
                <input
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="Deine Email"
                  className="w-full rounded-lg border border-black/10 bg-transparent px-3 py-2 text-sm"
                />
                <Button onClick={handleNewsletter}>Anmelden</Button>
              </div>
              {status && <p className="text-xs text-muted">{status}</p>}
            </div>
          </div>
        </div>
      </AnimatedSection>
    </div>
  );
}
