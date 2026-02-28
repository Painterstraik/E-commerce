import { notFound } from "next/navigation";
import { getGuideBySlug } from "@/lib/guides";
import { toBackgroundImageStyle } from "@/lib/backgroundImage";

const prepByTopic: Record<string, string[]> = {
  Aufbau: [
    "Arbeitsplatz freiräumen und antistatisch arbeiten.",
    "Passendes Werkzeug (Schraubendreher, Kabelbinder, Tücher) bereitlegen.",
    "Vor jedem Schritt Fotos machen, um den Ausgangszustand zu dokumentieren."
  ],
  Reinigung: [
    "Gerät vollständig vom Strom trennen und kurz entladen.",
    "Druckluft, Pinsel und Mikrofasertuch griffbereit legen.",
    "Flüssigkeiten nie direkt auf Elektronik sprühen."
  ],
  Wartung: [
    "Aktuellen Zustand (Temperaturen/Lautstärke) kurz notieren.",
    "Ersatzmaterial (z. B. Wärmeleitpaste) und Reinigungsmittel vorbereiten.",
    "Genug Zeit einplanen, damit nichts unter Hektik passiert."
  ],
  Troubleshooting: [
    "Fehlerbild notieren (wann, wie oft, unter welcher Last).",
    "Nur eine Änderung pro Testdurchlauf durchführen.",
    "Vor größeren Eingriffen Daten sichern."
  ],
  Performance: [
    "Ausgangswerte mit Benchmarks oder Monitoring erfassen.",
    "Ziel definieren: weniger Lautstärke, mehr FPS oder niedrigere Temperaturen.",
    "Stabilität nach jeder Anpassung unter Last testen."
  ]
};

const pitfallsByTopic: Record<string, string[]> = {
  Aufbau: [
    "Schrauben zu fest anziehen und Gewinde beschädigen.",
    "Frontpanel- und Stromkabel vertauschen.",
    "Zu wenig Platz für Luftstrom zwischen Komponenten."
  ],
  Reinigung: [
    "Lüfter beim Ausblasen nicht festhalten.",
    "Zu viel Flüssigkeit auf empfindliche Bauteile bringen.",
    "Filter reinigen, aber Innenraum auslassen."
  ],
  Wartung: [
    "Wartungsintervalle zu lange hinauszögern.",
    "Paste oder Pads falsch dosieren.",
    "Temperaturen nach der Wartung nicht prüfen."
  ],
  Troubleshooting: [
    "Mehrere Änderungen gleichzeitig durchführen.",
    "Logs und Fehlermeldungen nicht dokumentieren.",
    "Defekte Kabel als Fehlerquelle übersehen."
  ],
  Performance: [
    "Nur auf Peak-FPS schauen statt Frametimes.",
    "Zu aggressives Tuning ohne Stabilitätstest.",
    "Temperaturen bei Optimierung ignorieren."
  ]
};

function detailText(topic: string, stepNumber: number) {
  const byTopic: Record<string, string[]> = {
    Aufbau: [
      "Nimm dir für den Schritt bewusst Zeit und arbeite ohne Kraftaufwand.",
      "Kontrolliere nach dem Umsetzen direkt, ob alle Teile spannungsfrei sitzen.",
      "Wenn etwas nicht passt, keinen Druck ausüben, sondern Ausrichtung prüfen.",
      "Bevor du weitergehst, kurz Kabelwege und Luftstrom erneut begutachten."
    ],
    Reinigung: [
      "Arbeite in kurzen Intervallen, damit sich Staub nicht wieder verteilt.",
      "Halte empfindliche Bereiche mit etwas Abstand und ruhigen Bewegungen sauber.",
      "Wiederhole den Schritt bei Bedarf statt mit hoher Intensität zu arbeiten.",
      "Nach jedem Abschnitt Sichtkontrolle machen und erst dann weitermachen."
    ],
    Wartung: [
      "Dokumentiere kurz, was du verändert hast, damit du Ergebnisse vergleichen kannst.",
      "Achte besonders auf gleichmäßige Montage und saubere Kontaktflächen.",
      "Teste nach dem Schritt einmal im Idle und einmal unter Last.",
      "Falls Werte schlechter werden, den letzten stabilen Zustand wiederherstellen."
    ],
    Troubleshooting: [
      "Ändere nur diesen Punkt und teste danach reproduzierbar mit gleichem Szenario.",
      "Halte Fehlercodes oder Auffälligkeiten direkt fest.",
      "Wenn der Fehler bleibt, den Schritt zurückrollen und erst dann weitermachen.",
      "So erkennst du sauber, welche Maßnahme wirklich geholfen hat."
    ],
    Performance: [
      "Führe den Schritt in kleinen Abstufungen aus statt in großen Sprüngen.",
      "Nach jeder Anpassung Benchmark und Alltagsszenario vergleichen.",
      "Achte auf Frametimes, Temperaturen und Lautstärke zusammen.",
      "Nur stabile Einstellungen als Profil dauerhaft übernehmen."
    ]
  };

  const topicTexts = byTopic[topic] ?? byTopic.Wartung;
  return topicTexts[(stepNumber - 1) % topicTexts.length];
}

export default function GuidePage({ params }: { params: { slug: string } }) {
  const guide = getGuideBySlug(params.slug);
  if (!guide) {
    notFound();
  }

  return (
    <div className="container py-12">
      <div className="rounded-3xl bg-white p-8 shadow-soft md:p-10">
        <div
          className="h-64 w-full rounded-2xl bg-cover bg-center"
          style={toBackgroundImageStyle(guide.image)}
        />
        <div className="mt-6 flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-primary/10 px-2 py-1 text-[11px] font-semibold text-primary">
            {guide.topic}
          </span>
          <span className="rounded-full bg-mist px-2 py-1 text-[11px] font-semibold text-muted">
            {guide.level}
          </span>
          <span className="rounded-full bg-mist px-2 py-1 text-[11px] font-semibold text-muted">
            {guide.readTime}
          </span>
        </div>
        <h1 className="mt-3 font-display text-3xl md:text-4xl">{guide.title}</h1>
        <p className="mt-3 max-w-3xl text-sm text-muted md:text-base">{guide.desc}</p>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1fr,2fr]">
          <section className="rounded-2xl border border-black/10 bg-mist p-5">
            <h2 className="font-display text-xl">Vorbereitung</h2>
            <div className="mt-3 grid gap-2 text-sm text-muted">
              {(prepByTopic[guide.topic] ?? []).map((item) => (
                <p key={item} className="rounded-lg bg-white px-3 py-2">
                  {item}
                </p>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-black/10 bg-mist p-5">
            <h2 className="font-display text-xl">Schritt für Schritt</h2>
            <div className="mt-4 grid gap-3">
              {guide.steps.map((step, index) => (
                <article
                  key={step}
                  className="rounded-xl border border-black/10 bg-white p-4"
                >
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-white">
                      {index + 1}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-ink">{step}</p>
                      <p className="mt-1 text-sm text-muted">
                        {detailText(guide.topic, index + 1)}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <section className="rounded-2xl border border-black/10 bg-mist p-5">
            <h3 className="font-display text-lg">Häufige Fehler</h3>
            <div className="mt-3 grid gap-2 text-sm text-muted">
              {(pitfallsByTopic[guide.topic] ?? []).map((item) => (
                <p key={item} className="rounded-lg bg-white px-3 py-2">
                  {item}
                </p>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-black/10 bg-mist p-5">
            <h3 className="font-display text-lg">Ergebnis-Check</h3>
            <div className="mt-3 grid gap-2 text-sm text-muted">
              <p className="rounded-lg bg-white px-3 py-2">
                System startet stabil und ohne Fehlermeldung.
              </p>
              <p className="rounded-lg bg-white px-3 py-2">
                Temperaturen und Lautstärke sind im erwarteten Bereich.
              </p>
              <p className="rounded-lg bg-white px-3 py-2">
                Kabel, Anschlüsse und Luftstrom sind sauber organisiert.
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
