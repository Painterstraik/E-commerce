"use client";

import { useState } from "react";
import { AnimatedSection } from "@/components/AnimatedSection";
import { Button } from "@/components/ui/button";

export default function UeberUnsPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<string | null>(null);

  function handleSubmit() {
    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus("Bitte alle Felder ausfüllen.");
      return;
    }
    setStatus("Danke! Wir melden uns so schnell wie möglich bei dir.");
    setName("");
    setEmail("");
    setMessage("");
  }

  return (
    <div className="bg-hero-radial">
      <div className="container py-14 md:py-20">
        <AnimatedSection className="rounded-3xl border border-black/10 bg-white px-7 py-10 shadow-soft md:px-12 md:py-14">
          <p className="inline-flex rounded-full bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-primary">
            Über uns
          </p>
          <h1 className="mt-5 max-w-5xl font-display text-5xl font-black leading-tight md:text-6xl">
            Technik, Service und Support aus einer Hand.
          </h1>
          <p className="mt-6 max-w-4xl text-base text-muted md:text-xl">
            Plug & Scrub steht für leistungsstarke Systeme, ehrliche Beratung und saubere Technik.
            Wir begleiten dich vom ersten Setup über Optimierung bis zur regelmäßigen Reinigung, damit
            dein PC zuverlässig läuft und langfristig stark bleibt.
          </p>

          <div className="mt-12 grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl border border-black/10 bg-mist/80 p-5 md:p-6 dark:!border-slate-700 dark:!bg-slate-900">
              <p className="text-2xl font-semibold text-ink dark:!text-white md:text-3xl">3+ Jahre</p>
              <p className="mt-2 text-sm text-muted dark:!text-white/90 md:text-base">aktive Builds und Serviceeinsätze</p>
            </div>
            <div className="rounded-2xl border border-black/10 bg-mist/80 p-5 md:p-6 dark:!border-slate-700 dark:!bg-slate-900">
              <p className="text-2xl font-semibold text-ink dark:!text-white md:text-3xl">1000+</p>
              <p className="mt-2 text-sm text-muted dark:!text-white/90 md:text-base">Kundensysteme betreut und optimiert</p>
            </div>
            <div className="rounded-2xl border border-black/10 bg-mist/80 p-5 md:p-6 dark:!border-slate-700 dark:!bg-slate-900">
              <p className="text-2xl font-semibold text-ink dark:!text-white md:text-3xl">persönlich</p>
              <p className="mt-2 text-sm text-muted dark:!text-white/90 md:text-base">Beratung statt Standardantworten</p>
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection className="mt-8 rounded-3xl border border-black/10 bg-white px-7 py-9 shadow-soft md:px-12 md:py-12">
          <h2 className="font-display text-3xl font-black md:text-5xl">Wer wir sind</h2>
          <p className="mt-5 max-w-4xl text-base text-muted md:text-lg">
            Wir entwickeln individuelle PC-Lösungen für Gaming, Content Creation und Business und
            begleiten dich von der ersten Beratung bis zur langfristigen Unterstützung.
          </p>

          <div className="mt-8 space-y-4">
            <AnimatedSection className="rounded-2xl border border-black/10 bg-mist p-6 md:p-7">
              <h3 className="font-display text-2xl md:text-3xl">Unser Anspruch</h3>
              <p className="mt-3 text-base text-muted md:text-lg">
                Wir arbeiten nachvollziehbar, dokumentieren sauber und erklären jeden Schritt so,
                dass auch komplexe Technik verständlich bleibt.
              </p>
            </AnimatedSection>

            <AnimatedSection className="rounded-2xl border border-black/10 bg-mist p-6 md:p-7">
              <h3 className="font-display text-2xl md:text-3xl">Was dich erwartet</h3>
              <div className="mt-5 grid gap-4 md:grid-cols-3">
                <div className="rounded-xl border border-black/10 bg-white p-5 transition-all duration-500 hover:-translate-y-1 hover:shadow-soft">
                  <p className="text-lg font-semibold md:text-xl">Klare Beratung</p>
                  <p className="mt-2 text-sm text-muted md:text-base">
                    Verständliche Empfehlungen statt unnötiger Komplexität.
                  </p>
                </div>
                <div className="rounded-xl border border-black/10 bg-white p-5 transition-all duration-500 hover:-translate-y-1 hover:shadow-soft">
                  <p className="text-lg font-semibold md:text-xl">Saubere Umsetzung</p>
                  <p className="mt-2 text-sm text-muted md:text-base">
                    Aufbau, Wartung und Reinigung mit klaren Abläufen.
                  </p>
                </div>
                <div className="rounded-xl border border-black/10 bg-white p-5 transition-all duration-500 hover:-translate-y-1 hover:shadow-soft">
                  <p className="text-lg font-semibold md:text-xl">Direkter Support</p>
                  <p className="mt-2 text-sm text-muted md:text-base">
                    Schnelle Hilfe bei Fragen, Problemen und Upgrades.
                  </p>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </AnimatedSection>

        <AnimatedSection
          id="kontaktformular"
          className="mt-8 rounded-3xl border border-black/10 bg-white px-7 py-9 shadow-soft md:px-12 md:py-12"
        >
          <h2 className="font-display text-3xl font-black md:text-5xl">Fragen oder Anliegen?</h2>
          <p className="mt-4 max-w-4xl text-base text-muted md:text-lg">
            Falls du Fragen zu Produkten, Services oder einem konkreten Problem hast, kannst du uns
            hier direkt kontaktieren. Wir melden uns schnellstmöglich zurück.
          </p>
          <p className="mt-2 max-w-4xl text-base text-muted md:text-lg">
            Über das Formular erreichst du unser Team direkt. Für dringende Themen nennen wir dir in
            der Antwort den schnellsten weiteren Weg.
          </p>

          <div className="mt-7 rounded-2xl border border-black/10 bg-mist p-6 md:p-8">
            <h3 className="font-display text-2xl md:text-3xl">Kontaktformular</h3>
            <div className="mt-5 grid gap-4">
              <input
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Name"
                className="w-full rounded-xl border border-black/10 bg-white px-4 py-3 text-base transition-shadow duration-300 focus:outline-none focus:ring-2 focus:ring-primary/25"
              />
              <input
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="E-Mail"
                className="w-full rounded-xl border border-black/10 bg-white px-4 py-3 text-base transition-shadow duration-300 focus:outline-none focus:ring-2 focus:ring-primary/25"
              />
              <textarea
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                placeholder="Nachricht"
                rows={7}
                className="w-full rounded-xl border border-black/10 bg-white px-4 py-3 text-base transition-shadow duration-300 focus:outline-none focus:ring-2 focus:ring-primary/25"
              />
              <Button
                type="button"
                onClick={handleSubmit}
                className="w-full text-base md:w-auto md:px-7 md:py-6"
              >
                Nachricht senden
              </Button>
              {status && <p className="text-sm text-muted">{status}</p>}
            </div>
          </div>
        </AnimatedSection>
      </div>
    </div>
  );
}
