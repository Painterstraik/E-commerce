"use client";

import { useMemo, useState } from "react";
import { AnimatedSection } from "@/components/AnimatedSection";

const BASE_PRICE = 79;
const WEEK_DAYS = ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"];
const DEFAULT_SLOTS = ["09:00", "11:30", "14:00", "16:30"];

function toDateKey(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function parseDateKey(key: string) {
  return new Date(`${key}T00:00:00`);
}

function formatMonth(date: Date) {
  return date.toLocaleDateString("de-DE", {
    month: "long",
    year: "numeric"
  });
}

function formatSelectedDate(key: string | null) {
  if (!key) {
    return "-";
  }
  return parseDateKey(key).toLocaleDateString("de-DE", {
    weekday: "long",
    day: "2-digit",
    month: "long",
    year: "numeric"
  });
}

function monthMatrix(date: Date) {
  const year = date.getFullYear();
  const month = date.getMonth();
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const daysInMonth = lastDay.getDate();

  const mondayBasedStart = (firstDay.getDay() + 6) % 7;
  const cells: Array<number | null> = [];

  for (let i = 0; i < mondayBasedStart; i += 1) {
    cells.push(null);
  }
  for (let day = 1; day <= daysInMonth; day += 1) {
    cells.push(day);
  }

  return cells;
}

function availabilityByDate(date: Date) {
  const year = date.getFullYear();
  const month = date.getMonth();
  const end = new Date(year, month + 1, 0).getDate();
  const map: Record<string, string[]> = {};

  for (let day = 1; day <= end; day += 1) {
    const current = new Date(year, month, day);
    const jsWeekday = current.getDay();
    if (jsWeekday === 0 || jsWeekday === 6) {
      continue;
    }

    const baseSlots = [...DEFAULT_SLOTS];
    if (day % 3 === 0) {
      baseSlots.pop();
    }
    if (day % 5 === 0) {
      baseSlots.splice(0, 1);
    }

    if (baseSlots.length > 0) {
      map[toDateKey(current)] = baseSlots;
    }
  }

  return map;
}

export default function ReinigungsservicePage() {
  const [displayMonth, setDisplayMonth] = useState(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  });
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [bookingDone, setBookingDone] = useState(false);
  const [bookingPanelOpen, setBookingPanelOpen] = useState(false);
  const [contactEmail, setContactEmail] = useState("");
  const [contactAddress, setContactAddress] = useState("");

  const days = useMemo(() => monthMatrix(displayMonth), [displayMonth]);
  const availability = useMemo(() => availabilityByDate(displayMonth), [displayMonth]);
  const selectedSlots = selectedDate ? availability[selectedDate] ?? [] : [];
  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(contactEmail.trim());
  const isAddressValid =
    /[A-Za-zÄÖÜäöüß]/.test(contactAddress.trim()) &&
    /\d/.test(contactAddress.trim()) &&
    contactAddress.trim().length >= 6;
  const canBook = Boolean(selectedDate && selectedTime && isEmailValid && isAddressValid);

  function previousMonth() {
    setDisplayMonth((prev) => new Date(prev.getFullYear(), prev.getMonth() - 1, 1));
    setSelectedDate(null);
    setSelectedTime(null);
    setBookingDone(false);
  }

  function nextMonth() {
    setDisplayMonth((prev) => new Date(prev.getFullYear(), prev.getMonth() + 1, 1));
    setSelectedDate(null);
    setSelectedTime(null);
    setBookingDone(false);
  }

  function handleSelectDate(day: number) {
    const key = toDateKey(new Date(displayMonth.getFullYear(), displayMonth.getMonth(), day));
    if (!availability[key]) {
      return;
    }
    setSelectedDate(key);
    setSelectedTime(null);
    setBookingDone(false);
  }

  function handleBook() {
    if (!selectedDate || !selectedTime) {
      return;
    }
    setBookingDone(true);
  }

  return (
    <div className="bg-hero-radial">
      <div className="container py-14 md:py-20">
        <AnimatedSection className="rounded-3xl border border-black/10 bg-white px-7 py-10 shadow-soft md:px-12 md:py-14">
          <p className="inline-flex rounded-full bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-primary">
            Service
          </p>
          <h1 className="mt-5 font-display text-5xl font-black md:text-6xl">
            Reinigungsservice für Privat & Business
          </h1>
          <p className="mt-5 max-w-4xl text-base text-muted md:text-xl">
            Wir reinigen PCs, Arbeitsplätze und komplette Geräteflotten professionell.
            Damit Systeme leiser laufen, länger halten und stabil performen.
          </p>
        </AnimatedSection>

        <AnimatedSection className="mt-8 rounded-3xl border border-black/10 bg-white px-7 py-9 shadow-soft md:px-12 md:py-12">
          <section className="rounded-3xl border border-black/10 bg-mist p-7 md:p-9">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-display text-4xl font-black md:text-5xl">Privat</h2>
              <div className="flex flex-col items-start gap-3">
                <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-primary">
                  Basispreis ab {BASE_PRICE} EUR
                </span>
                <button
                  type="button"
                  onClick={() => setBookingPanelOpen((prev) => !prev)}
                  className="btn-shine inline-flex rounded-lg border border-black/10 bg-primary px-4 py-2 text-sm font-semibold text-white transition-all duration-300 hover:bg-primary/90"
                >
                  {bookingPanelOpen ? "Verfügbarkeit ausblenden" : "Verfügbarkeit anzeigen"}
                </button>
              </div>
            </div>
            <p className="mt-4 text-base text-muted md:text-lg">
              Für Gaming-PCs, Home-Office-Systeme und Setups zu Hause.
            </p>
            <p className="mt-3 text-base text-muted md:text-lg">
              Wir kommen mit unserem Transporter inklusive mobiler Reinigungsstation direkt zu dir nach Hause
              und reinigen dein System professionell vor Ort.
            </p>

            <div className="mt-7 grid gap-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted">Enthalten</p>
              <ul className="grid gap-2 text-base">
                <li>• Tiefenreinigung von Lüftern, Filtern und Radiatoren</li>
                <li>• Sichtprüfung von Kabeln, Steckern und Airflow</li>
                <li>• Optional: Wärmeleitpaste-Wechsel</li>
                <li>• Abschlusscheck für Temperatur und Lautstärke</li>
              </ul>
            </div>

            <div className="mt-7 rounded-xl border border-black/10 bg-white p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted">Ablauf</p>
              <p className="mt-2 text-base text-muted">
                Anfrage → Terminvereinbarung → Vor-Ort-Reinigung mit unserem Service-Transporter →
                Abschlussbericht mit Empfehlungen.
              </p>
            </div>
          </section>
        </AnimatedSection>

        <AnimatedSection className="mt-8 rounded-3xl border border-black/10 bg-white px-7 py-9 shadow-soft md:px-12 md:py-12">
          <section className="rounded-3xl border border-black/10 bg-mist p-7 md:p-9">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-display text-4xl font-black md:text-5xl">Business</h2>
              <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-primary">
                Individuelle Pakete
              </span>
            </div>
            <p className="mt-4 text-base text-muted md:text-lg">
              Für Büros, Agenturen, Schulen und IT-Flotten mit planbaren Wartungsintervallen.
            </p>

            <div className="mt-7 grid gap-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted">Enthalten</p>
              <ul className="grid gap-2 text-base">
                <li>• Regelmäßige Wartungsfenster (monatlich/quartalsweise)</li>
                <li>• Dokumentation je Arbeitsplatz oder Gerät</li>
                <li>• Priorisierte Vor-Ort-Einsätze</li>
                <li>• Optionaler SLA für feste Reaktionszeiten</li>
              </ul>
            </div>

            <div className="mt-7 rounded-xl border border-black/10 bg-white p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted">Ablauf</p>
              <p className="mt-2 text-base text-muted">
                Erstgespräch → Bestandsaufnahme → Serviceplan → wiederkehrende Reinigung und Reporting.
              </p>
            </div>

            <a
              href="/ueber-uns#kontaktformular"
              className="btn-shine mt-7 inline-flex rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary/90"
            >
              Individuelles Angebot
            </a>
          </section>
        </AnimatedSection>

        <AnimatedSection className="mt-8 rounded-3xl border border-black/10 bg-white px-7 py-9 shadow-soft md:px-12 md:py-12">
          <div className="rounded-2xl border border-black/10 bg-mist p-6 md:p-8">
            <h3 className="font-display text-3xl font-black md:text-4xl">Was passt zu dir?</h3>
            <div className="mt-5 grid gap-4 text-base md:grid-cols-3">
              <div className="rounded-xl border border-black/10 bg-white p-5 transition-all duration-500 hover:-translate-y-1 hover:shadow-soft">
                <p className="text-lg font-semibold">Privat</p>
                <p className="mt-2 text-muted">Einzelne Systeme, flexible Termine, schnelle Optimierung.</p>
              </div>
              <div className="rounded-xl border border-black/10 bg-white p-5 transition-all duration-500 hover:-translate-y-1 hover:shadow-soft">
                <p className="text-lg font-semibold">Business</p>
                <p className="mt-2 text-muted">Mehrere Geräte, planbare Wartung, klare Prozesse.</p>
              </div>
              <div className="rounded-xl border border-black/10 bg-white p-5 transition-all duration-500 hover:-translate-y-1 hover:shadow-soft">
                <p className="text-lg font-semibold">Support</p>
                <p className="mt-2 text-muted">Rückfragen und Empfehlungen direkt nach dem Service.</p>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
      <div
        className={`fixed inset-0 z-[80] flex items-center justify-center px-4 transition-all duration-300 ${
          bookingPanelOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <button
          type="button"
          aria-label="Popup schließen"
          onClick={() => setBookingPanelOpen(false)}
          className="absolute inset-0 bg-black/45 backdrop-blur-[2px]"
        />
        <div
          className={`relative z-[81] w-full max-w-5xl rounded-2xl border border-black/10 bg-white p-5 shadow-soft transition-all duration-300 md:p-6 ${
            bookingPanelOpen ? "translate-y-0 scale-100" : "translate-y-4 scale-95"
          }`}
        >
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-display text-2xl font-black md:text-3xl">
              Verfügbarkeit & verbindliche Buchung
            </h3>
            <button
              type="button"
              onClick={() => setBookingPanelOpen(false)}
              className="btn-shine rounded-lg border border-black/10 bg-white px-3 py-2 text-sm font-semibold"
            >
              Schließen
            </button>
          </div>

          <div className="grid gap-6 lg:grid-cols-[1.2fr,1fr]">
            <div className="rounded-xl border border-black/10 bg-mist p-4 md:p-5">
              <div className="mb-4 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={previousMonth}
                  className="btn-shine rounded-lg border border-black/10 bg-white px-3 py-2 text-sm font-semibold transition-colors hover:bg-primary/5"
                >
                  Zurück
                </button>
                <p className="font-semibold capitalize text-ink">{formatMonth(displayMonth)}</p>
                <button
                  type="button"
                  onClick={nextMonth}
                  className="btn-shine rounded-lg border border-black/10 bg-white px-3 py-2 text-sm font-semibold transition-colors hover:bg-primary/5"
                >
                  Weiter
                </button>
              </div>

              <div className="grid grid-cols-7 gap-2 text-center text-xs font-semibold text-muted">
                {WEEK_DAYS.map((day) => (
                  <span key={day}>{day}</span>
                ))}
              </div>

              <div className="mt-2 grid grid-cols-7 gap-2">
                {days.map((day, index) => {
                  if (!day) {
                    return <div key={`empty-${index}`} className="h-10 rounded-md" />;
                  }

                  const key = toDateKey(
                    new Date(displayMonth.getFullYear(), displayMonth.getMonth(), day)
                  );
                  const isAvailable = Boolean(availability[key]?.length);
                  const isSelected = selectedDate === key;

                  return (
                    <button
                      type="button"
                      key={key}
                      onClick={() => handleSelectDate(day)}
                      disabled={!isAvailable}
                      className={`btn-shine h-10 rounded-md text-sm font-semibold transition-all ${
                        isSelected
                          ? "bg-primary text-white shadow-soft"
                          : isAvailable
                            ? "border border-black/10 bg-white text-ink hover:-translate-y-0.5"
                            : "cursor-not-allowed border border-black/10 bg-white/60 text-muted"
                      }`}
                    >
                      {day}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="rounded-xl border border-black/10 bg-mist p-4 md:p-5">
              <p className="text-sm font-semibold">Verfügbare Zeitfenster</p>
              <p className="mt-1 text-sm text-muted">{formatSelectedDate(selectedDate)}</p>

              <div className="mt-4 grid grid-cols-2 gap-2">
                {selectedSlots.length > 0 ? (
                  selectedSlots.map((slot) => (
                    <button
                      type="button"
                      key={slot}
                      onClick={() => {
                        setSelectedTime(slot);
                        setBookingDone(false);
                      }}
                      className={`btn-shine rounded-lg border px-3 py-2 text-sm font-semibold transition-all ${
                        selectedTime === slot
                          ? "border-primary bg-primary text-white"
                          : "border-black/10 bg-white text-ink hover:bg-primary/5"
                      }`}
                    >
                      {slot}
                    </button>
                  ))
                ) : (
                  <p className="col-span-2 text-sm text-muted">
                    Bitte zuerst einen verfügbaren Tag im Kalender auswählen.
                  </p>
                )}
              </div>

              <div className="mt-5 grid gap-3">
                <label className="grid gap-1 text-xs font-semibold uppercase tracking-wider text-muted">
                  E-Mail
                  <input
                    type="email"
                    value={contactEmail}
                    onChange={(event) => {
                      setContactEmail(event.target.value);
                      setBookingDone(false);
                    }}
                    placeholder="name@beispiel.de"
                    className="rounded-lg border border-black/10 bg-white px-3 py-2 text-sm font-normal text-ink outline-none ring-primary/25 transition focus:ring-2"
                  />
                </label>
                {!isEmailValid && contactEmail.trim().length > 0 && (
                  <p className="text-xs text-red-600">Bitte eine gültige E-Mail-Adresse eingeben.</p>
                )}
                <label className="grid gap-1 text-xs font-semibold uppercase tracking-wider text-muted">
                  Adresse
                  <input
                    value={contactAddress}
                    onChange={(event) => {
                      setContactAddress(event.target.value);
                      setBookingDone(false);
                    }}
                    placeholder="Musterstraße 12, 12345 Musterstadt"
                    className="rounded-lg border border-black/10 bg-white px-3 py-2 text-sm font-normal text-ink outline-none ring-primary/25 transition focus:ring-2"
                  />
                </label>
                {!isAddressValid && contactAddress.trim().length > 0 && (
                  <p className="text-xs text-red-600">
                    Bitte eine vollständige Adresse mit Straße und Hausnummer eingeben.
                  </p>
                )}
              </div>

              <div className="mt-5 rounded-lg border border-black/10 bg-white p-4 text-sm">
                <p className="font-semibold">Preisinfo</p>
                <p className="mt-1 text-muted">Basispreis: {BASE_PRICE} EUR</p>
                <p className="text-muted">Fahrtkosten: werden beim Termin zusätzlich berechnet</p>
                <p className="mt-2 text-muted">
                  Diese Buchung ist verbindlich. Der endgültige Betrag wird nach Abschluss der Arbeit festgelegt.
                </p>
              </div>

              <button
                type="button"
                onClick={handleBook}
                disabled={!canBook}
                className={`btn-shine mt-5 w-full rounded-lg px-4 py-3 text-sm font-semibold transition-all ${
                  !canBook
                    ? "cursor-not-allowed bg-slate/40 text-white"
                    : bookingDone
                      ? "bg-emerald-600 text-white"
                      : "bg-primary text-white hover:bg-primary/90"
                }`}
              >
                {bookingDone ? "Verbindlich gebucht ✓" : "Verbindlich buchen"}
              </button>

              {bookingDone && (
                <p className="mt-3 text-sm text-emerald-700 dark:text-emerald-300">
                  Termin reserviert am {formatSelectedDate(selectedDate)} um {selectedTime} Uhr.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
