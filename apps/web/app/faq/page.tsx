import Link from "next/link";

const sections = [
  {
    title: "Kaufberatung",
    items: [
      {
        q: "Welchen PC brauche ich fuer Gaming?",
        a: "Fuer 1080p reicht Mittelklasse, fuer 1440p empfehlen wir obere Mittelklasse."
      },
      {
        q: "Wie viel RAM ist sinnvoll?",
        a: "Gaming 32GB, Creator 64GB oder mehr."
      }
    ]
  },
  {
    title: "Bestellung & Versand",
    items: [
      {
        q: "Wie lange dauert der Versand?",
        a: "In der Regel 2-4 Werktage, bei Sonderbuilds etwas laenger."
      },
      {
        q: "Kann ich meine Bestellung verfolgen?",
        a: "Ja, nach Versand bekommst du eine Tracking-Mail."
      }
    ]
  },
  {
    title: "Service & Rueckgabe",
    items: [
      {
        q: "Wie funktioniert die Rueckgabe?",
        a: "30 Tage Rueckgaberecht, bitte Support kontaktieren."
      },
      {
        q: "Bietet ihr Support?",
        a: "Ja, lebenslanger Support inklusive."
      }
    ]
  }
];

export default function FaqPage() {
  return (
    <div className="container py-12">
      <div className="rounded-3xl bg-white p-8 shadow-soft">
        <div className="flex items-center justify-between">
          <h1 className="font-display text-3xl">FAQ</h1>
          <Link href="/products" className="text-sm text-primary">
            Zum Shop
          </Link>
        </div>
        <p className="mt-2 text-sm text-muted">
          Antworten auf die wichtigsten Fragen rund um Kauf, Versand und Support.
        </p>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {sections.map((section) => (
            <div key={section.title} className="rounded-2xl border border-black/10 bg-mist p-5">
              <h2 className="font-display text-lg">{section.title}</h2>
              <div className="mt-4 grid gap-3 text-sm">
                {section.items.map((item) => (
                  <div key={item.q} className="rounded-xl bg-white p-3">
                    <p className="font-medium text-ink">{item.q}</p>
                    <p className="mt-1 text-muted">{item.a}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
