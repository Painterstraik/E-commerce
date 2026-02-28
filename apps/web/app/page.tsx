"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatedSection } from "@/components/AnimatedSection";
import { Button } from "@/components/ui/button";
import { HeroSlider } from "@/components/HeroSlider";
import { toBackgroundImageStyle } from "@/lib/backgroundImage";

const highlights = [
  {
    strong: "30 Tage",
    text: "Rückgaberecht"
  },
  {
    strong: "Lebenslanger",
    text: "Support"
  },
  {
    strong: "3 Jahre",
    text: "Garantie"
  },
  {
    strong: "0% Finanzierung",
    text: "möglich"
  }
];

const latestConfigs = [
  {
    title: "Aurora Gaming X",
    desc: "RTX 4070 + Ryzen 7 7800X3D, 32GB DDR5.",
    price: "1.799 EUR",
    image:
      "/products/systems/gaming-pc.svg",
    href: "/products/aurora-gaming-x"
  },
  {
    title: "Creator Studio Z",
    desc: "RTX 4080 + Ryzen 9 7900X, 64GB DDR5.",
    price: "2.399 EUR",
    image:
      "/products/systems/creator-pc.svg",
    href: "/products/creator-studio-z"
  },
  {
    title: "Office Silent S",
    desc: "Kompakt, leise, energieeffizient.",
    price: "899 EUR",
    image:
      "/products/systems/office-pc.svg",
    href: "/products/office-silent-s"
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
      "/products/cleaning/air-blast.svg",
    href: "/products/cryoclean-air-blast"
  },
  {
    name: "PureIso 99",
    price: "7,90 EUR",
    image:
      "/products/cleaning/isopropanol.svg",
    href: "/products?category=cleaning&q=iso"
  },
  {
    name: "StaticSafe Brush Set",
    price: "11,50 EUR",
    image:
      "/products/cleaning/brush-set.svg",
    href: "/products?category=cleaning&q=pinsel"
  },
  {
    name: "DustGuard Vacuum Mini",
    price: "24,90 EUR",
    image:
      "/products/cleaning/air-blast.svg",
    href: "/products?category=cleaning&q=dust"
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
  },
  {
    name: "Laura B.",
    text: "Mega zufrieden mit Leistung und Lautstärke, jederzeit wieder.",
    rating: 5
  },
  {
    name: "Emre K.",
    text: "Lieferung pünktlich, Aufbau hochwertig und sauber.",
    rating: 5
  },
  {
    name: "Felix N.",
    text: "Support war direkt erreichbar und hat sofort geholfen.",
    rating: 5
  },
  {
    name: "Mara L.",
    text: "Preis passt, Performance noch besser als erwartet.",
    rating: 4
  },
  {
    name: "Tobias H.",
    text: "Sehr gute Beratung vor dem Kauf und top Nachbetreuung.",
    rating: 5
  },
  {
    name: "Nina E.",
    text: "System kam startklar an, alles lief auf Anhieb.",
    rating: 5
  },
  {
    name: "Patrick D.",
    text: "Kühlung ist leise, selbst unter Last bleibt alles stabil.",
    rating: 4
  },
  {
    name: "Can A.",
    text: "Rückfragen wurden schnell beantwortet, wirklich stark.",
    rating: 5
  },
  {
    name: "Sarah V.",
    text: "Optik und Kabelmanagement sind richtig professionell.",
    rating: 5
  },
  {
    name: "Kevin T.",
    text: "Gutes Gesamtpaket aus Preis, Qualität und Service.",
    rating: 4
  }
];

export default function HomePage() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<string | null>(null);
  const [newsletterSuccess, setNewsletterSuccess] = useState(false);
  const [tickerDocked, setTickerDocked] = useState(false);
  const [tickerHeight, setTickerHeight] = useState(0);
  const marqueeViewportRef = useRef<HTMLDivElement | null>(null);
  const tickerAnchorRef = useRef<HTMLDivElement | null>(null);
  const tickerRef = useRef<HTMLElement | null>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const featuredIndexRef = useRef(-1);
  const successTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const reviewsLoop = [...reviews, ...reviews];

  useEffect(() => {
    const navHeight = 80;

    const measureTicker = () => {
      const ticker = tickerRef.current;
      if (!ticker) return;
      setTickerHeight(ticker.offsetHeight);
    };

    const onScroll = () => {
      const anchor = tickerAnchorRef.current;
      if (!anchor) return;
      const shouldDock = anchor.getBoundingClientRect().top <= navHeight;
      setTickerDocked((prev) => (prev === shouldDock ? prev : shouldDock));
    };

    measureTicker();
    onScroll();

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measureTicker);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measureTicker);
    };
  }, []);

  useEffect(() => {
    let rafId = 0;
    const updateFocus = () => {
      const viewport = marqueeViewportRef.current;
      if (viewport) {
        const viewportRect = viewport.getBoundingClientRect();
        const viewportCenter = viewportRect.left + viewportRect.width / 2;
        let nearestIndex = -1;
        let nearestDistance = Number.POSITIVE_INFINITY;

        cardRefs.current.forEach((card, idx) => {
          if (!card) return;
          const rect = card.getBoundingClientRect();
          const cardCenter = rect.left + rect.width / 2;
          const distance = Math.abs(cardCenter - viewportCenter);
          if (distance < nearestDistance) {
            nearestDistance = distance;
            nearestIndex = idx;
          }
        });

        if (nearestIndex !== featuredIndexRef.current) {
          featuredIndexRef.current = nearestIndex;
          cardRefs.current.forEach((card, idx) => {
            if (!card) return;
            card.dataset.featured = idx === nearestIndex ? "true" : "false";
          });
        }
      } else if (featuredIndexRef.current !== -1) {
        featuredIndexRef.current = -1;
        cardRefs.current.forEach((card) => {
          if (!card) return;
          card.dataset.featured = "false";
        });
      }
      rafId = requestAnimationFrame(updateFocus);
    };

    rafId = requestAnimationFrame(updateFocus);
    return () => cancelAnimationFrame(rafId);
  }, []);

  useEffect(() => {
    return () => {
      if (successTimerRef.current) {
        clearTimeout(successTimerRef.current);
      }
    };
  }, []);

  async function handleNewsletter() {
    setStatus(null);
    setNewsletterSuccess(false);
    const res = await fetch("/api/newsletter", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email })
    });
    if (res.ok) {
      setStatus("Danke! Bitte Email bestätigen, falls nötig.");
      setEmail("");
      setNewsletterSuccess(true);
      if (successTimerRef.current) {
        clearTimeout(successTimerRef.current);
      }
      successTimerRef.current = setTimeout(() => {
        setNewsletterSuccess(false);
      }, 2600);
    } else {
      setStatus("Bitte prüfe deine Email.");
    }
  }

  return (
    <div className="bg-hero-radial">
      <HeroSlider />

      <div ref={tickerAnchorRef} aria-hidden="true" />
      {tickerDocked && tickerHeight > 0 ? <div style={{ height: tickerHeight }} /> : null}
      <section
        ref={tickerRef}
        className={`ticker-band border-y border-primary/30 bg-primary py-2 ${
          tickerDocked ? "fixed inset-x-0 top-20 z-40" : "relative"
        }`}
      >
        <div className="container">
          <div className="grid grid-cols-2 gap-3 py-0 text-center text-sm italic text-white md:grid-cols-4 md:gap-4 md:text-base">
            {highlights.map((item, index) => (
              <div
                key={item.strong}
                className={`px-2 py-1 transition-transform duration-300 ease-out hover:-translate-y-0.5 hover:scale-105 ${
                  index > 0 ? "md:border-l md:border-white/25" : ""
                }`}
              >
                <p className="font-black [font-weight:950] leading-tight">
                  {item.strong}
                </p>
                <p className="leading-tight text-white/85">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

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
            <Link
              key={item.title}
              href={item.href}
              className="rounded-2xl bg-white p-6 shadow-soft transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div
                className="h-40 rounded-xl bg-cover bg-center"
                style={toBackgroundImageStyle(item.image)}
              />
              <h3 className="mt-4 font-display text-lg">{item.title}</h3>
              <p className="mt-2 text-sm text-muted">{item.desc}</p>
              <p className="mt-3 text-sm text-primary">{item.price}</p>
            </Link>
          ))}
        </div>
        <p className="mt-4 text-sm text-muted">
          Frisch konfigurierte Systeme mit validierter Kompatibilität und Leistung.
        </p>
      </AnimatedSection>

      <AnimatedSection className="container py-10">
        <h2 className="font-display text-2xl font-black tracking-tight md:text-3xl">
          Was Unsere Kunden Sagen
        </h2>
        <div
          ref={marqueeViewportRef}
          className="review-marquee-viewport review-marquee-clip mt-6"
        >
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
            <Link
              key={item.name}
              href={item.href}
              className="rounded-xl bg-white p-4 shadow-soft transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div
                className="h-28 rounded-lg bg-cover bg-center"
                style={toBackgroundImageStyle(item.image)}
              />
              <p className="mt-3 text-sm">{item.name}</p>
              <p className="text-xs text-primary">{item.price}</p>
            </Link>
          ))}
        </div>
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
                style={toBackgroundImageStyle(guide.image)}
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

      <AnimatedSection className="container py-12">
        <div id="newsletter" className="rounded-2xl bg-white p-8 shadow-soft">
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
                <Button
                  onClick={handleNewsletter}
                  disabled={newsletterSuccess}
                  className={`min-w-[132px] transition-all duration-500 ${
                    newsletterSuccess ? "!bg-emerald-600 hover:!bg-emerald-600" : ""
                  }`}
                >
                  <span className="relative inline-flex h-4 items-center justify-center">
                    <span
                      className={`transition-all duration-400 ${
                        newsletterSuccess
                          ? "translate-y-2 opacity-0"
                          : "translate-y-0 opacity-100"
                      }`}
                    >
                      Anmelden
                    </span>
                    <span
                      className={`absolute text-lg leading-none transition-all duration-400 ${
                        newsletterSuccess
                          ? "translate-y-0 opacity-100"
                          : "-translate-y-2 opacity-0"
                      }`}
                    >
                      ✓
                    </span>
                  </span>
                </Button>
              </div>
              {status && <p className="text-xs text-muted">{status}</p>}
            </div>
          </div>
        </div>
      </AnimatedSection>
    </div>
  );
}
