import { notFound } from "next/navigation";

const guides = {
  "pc-pflege": {
    title: "User Guide: PC Pflege",
    image:
      "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1200&q=80",
    steps: [
      "PC ausschalten und vom Strom trennen.",
      "Seitenteil öffnen und groben Staub mit Druckluft entfernen.",
      "Lüfter und Filter mit Pinsel oder Tuch reinigen.",
      "Isopropanol für Oberflächen nutzen, danach trocknen lassen.",
      "PC wieder zusammensetzen und testen."
    ]
  },
  "komponentenwahl": {
    title: "FAQ: Komponentenwahl",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80",
    steps: [
      "GPU: Wähl je nach Auflösung und Spieltyp.",
      "CPU: Mehr Kerne für Creator, hoher Takt für Gaming.",
      "RAM: 32GB für Gaming/Creator, 64GB für Workstations.",
      "Speicher: NVMe für OS und Games, HDD für Archiv.",
      "Netzteil: 20% Puffer für Stabilität einplanen."
    ]
  },
  "kabelmanagement": {
    title: "Guide: Kabelmanagement",
    image:
      "https://images.unsplash.com/photo-1517433456452-f9633a875f6f?auto=format&fit=crop&w=1200&q=80",
    steps: [
      "Nur nötige Kabel anschließen, Rest entfernen.",
      "Kabel hinter dem Mainboard tray verlegen.",
      "Kabelbinder nutzen und Spannung vermeiden.",
      "Frontpanel-Kabel bündeln und sichern.",
      "Abschlusscheck: Airflow frei und sauber."
    ]
  }
} as const;

export default function GuidePage({ params }: { params: { slug: string } }) {
  const guide = guides[params.slug as keyof typeof guides];
  if (!guide) {
    notFound();
  }

  return (
    <div className="container py-12">
      <div className="rounded-3xl bg-white p-8 shadow-soft">
        <div
          className="h-56 w-full rounded-2xl bg-cover bg-center"
          style={{ backgroundImage: `url(${guide.image})` }}
        />
        <h1 className="mt-6 font-display text-3xl">{guide.title}</h1>
        <div className="mt-6 grid gap-3 text-sm text-muted">
          {guide.steps.map((step) => (
            <div key={step} className="rounded-xl border border-black/10 bg-mist p-4">
              {step}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
