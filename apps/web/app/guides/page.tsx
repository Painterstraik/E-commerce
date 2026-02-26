"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { AnimatedSection } from "@/components/AnimatedSection";
import { type GuideLevel, type GuideTopic, guideLibrary } from "@/lib/guides";

const allTopics: Array<GuideTopic | "Alle"> = [
  "Alle",
  "Aufbau",
  "Reinigung",
  "Wartung",
  "Troubleshooting",
  "Performance"
];
const allLevels: Array<GuideLevel | "Alle"> = [
  "Alle",
  "Einsteiger",
  "Mittel",
  "Fortgeschritten"
];

export default function GuidesOverviewPage() {
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState<GuideTopic | "Alle">("Alle");
  const [level, setLevel] = useState<GuideLevel | "Alle">("Alle");
  const [sortBy, setSortBy] = useState<"relevance" | "az" | "level">("relevance");

  const filteredGuides = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const levelRank: Record<GuideLevel, number> = {
      Einsteiger: 1,
      Mittel: 2,
      Fortgeschritten: 3
    };

    const result = guideLibrary.filter((guide) => {
      const matchesQuery =
        !needle ||
        `${guide.title} ${guide.desc} ${guide.topic} ${guide.level}`
          .toLowerCase()
          .includes(needle);
      const matchesTopic = topic === "Alle" || guide.topic === topic;
      const matchesLevel = level === "Alle" || guide.level === level;
      return matchesQuery && matchesTopic && matchesLevel;
    });

    if (sortBy === "az") {
      return [...result].sort((a, b) => a.title.localeCompare(b.title, "de"));
    }
    if (sortBy === "level") {
      return [...result].sort((a, b) => levelRank[a.level] - levelRank[b.level]);
    }
    return result;
  }, [query, topic, level, sortBy]);

  return (
    <div className="bg-hero-radial">
      <div className="container py-14 md:py-20">
        <AnimatedSection className="rounded-3xl border border-black/10 bg-white px-7 py-10 shadow-soft md:px-12 md:py-14">
          <h1 className="font-display text-5xl font-black md:text-6xl">Hilfe & Anleitungen</h1>
          <p className="mt-4 max-w-4xl text-base text-muted md:text-xl">
            Schritt-für-Schritt-Anleitungen zu Aufbau, Pflege, Wartung und Optimierung deines PCs.
            Finde schnell den passenden Guide nach Thema und Schwierigkeitsgrad.
          </p>

          <div className="mt-9 rounded-2xl border border-black/10 bg-mist p-5 md:p-6">
            <div className="grid gap-4 lg:grid-cols-[1.25fr,1fr,1fr,1fr]">
              <label className="grid gap-1.5 text-xs text-muted">
                <span>Suche</span>
                <input
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Guide suchen (z. B. reinigen, BIOS, zusammenbauen)"
                  className="w-full rounded-xl border border-black/10 bg-white px-4 py-3 text-sm"
                />
              </label>
              <label className="grid gap-1.5 text-xs text-muted">
                <span>Thema</span>
                <select
                  value={topic}
                  onChange={(event) => setTopic(event.target.value as GuideTopic | "Alle")}
                  className="w-full rounded-xl border border-black/10 bg-white px-4 py-3 text-sm"
                >
                  {allTopics.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </label>
              <label className="grid gap-1.5 text-xs text-muted">
                <span>Schwierigkeit</span>
                <select
                  value={level}
                  onChange={(event) => setLevel(event.target.value as GuideLevel | "Alle")}
                  className="w-full rounded-xl border border-black/10 bg-white px-4 py-3 text-sm"
                >
                  {allLevels.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </label>
              <label className="grid gap-1.5 text-xs text-muted">
                <span>Sortierung</span>
                <select
                  value={sortBy}
                  onChange={(event) => setSortBy(event.target.value as "relevance" | "az" | "level")}
                  className="w-full rounded-xl border border-black/10 bg-white px-4 py-3 text-sm"
                >
                  <option value="relevance">Relevanz</option>
                  <option value="az">A-Z</option>
                  <option value="level">Schwierigkeit</option>
                </select>
              </label>
            </div>
            <p className="mt-4 text-sm text-muted">{filteredGuides.length} Guides gefunden</p>
          </div>
        </AnimatedSection>

        <AnimatedSection className="mt-8 rounded-3xl border border-black/10 bg-white px-7 py-9 shadow-soft md:px-12 md:py-12">
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {filteredGuides.map((guide) => (
              <Link
                key={guide.slug}
                href={`/guides/${guide.slug}`}
                className="rounded-2xl border border-black/10 bg-mist p-5 transition-all duration-500 hover:-translate-y-1 hover:shadow-soft md:p-6"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <p className="rounded-full bg-primary/10 px-2 py-1 text-[11px] font-semibold uppercase tracking-wider text-primary">
                    {guide.topic}
                  </p>
                  <p className="rounded-full bg-white px-2 py-1 text-[11px] font-semibold uppercase tracking-wider text-muted">
                    {guide.level}
                  </p>
                  <p className="rounded-full bg-white px-2 py-1 text-[11px] font-semibold uppercase tracking-wider text-muted">
                    {guide.readTime}
                  </p>
                </div>
                <h2 className="mt-3 font-display text-xl">{guide.title}</h2>
                <p className="mt-3 text-sm text-muted md:text-base">{guide.desc}</p>
                <p className="mt-5 text-sm font-semibold text-primary">Anleitung öffnen</p>
              </Link>
            ))}
          </div>
          {filteredGuides.length === 0 && (
            <div className="mt-6 rounded-2xl border border-black/10 bg-mist p-5 text-sm text-muted">
              Keine Treffer. Versuch andere Stichwörter oder setze Filter zurück.
            </div>
          )}
        </AnimatedSection>
      </div>
    </div>
  );
}
