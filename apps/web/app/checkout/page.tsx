"use client";

import { type CSSProperties, useEffect, useMemo, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { useCart } from "@/lib/cart";
import {
  CreditCard,
  Mail,
  Package,
  Phone,
  ShieldCheck,
  Truck,
  User,
  Zap
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { createOrder } from "@/lib/api";
import { isValidEmail } from "@/lib/newsletter/popup";

const PROMO_STORAGE_KEY = "newsletterPromoCode";

function getDiscountRateFromCode(code: string) {
  const normalized = code.trim().toLowerCase();
  if (normalized === "bestandeneinsnull") return 1;
  if (normalized === "plug10") return 0.1;
  return 0;
}

export default function CheckoutPage() {
  const { items, total, clear } = useCart();
  const [userId, setUserId] = useState<string | null>(null);
  const [status, setStatus] = useState<string | null>(null);
  const [paymentSuccess, setPaymentSuccess] = useState<string | null>(null);
  const [showConfetti, setShowConfetti] = useState(false);
  const [delivery, setDelivery] = useState("standard");
  const [paymentMethod, setPaymentMethod] = useState("Apple Pay");
  const [loading, setLoading] = useState(false);
  const [validatedReady, setValidatedReady] = useState(false);
  const [newsletterOptIn, setNewsletterOptIn] = useState(false);
  const [paySuccessAnimating, setPaySuccessAnimating] = useState(false);
  const [appliedPromoCode, setAppliedPromoCode] = useState("");
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    street: "",
    houseNumber: "",
    postalCode: "",
    city: "",
    country: "Deutschland"
  });
  const [paymentDetails, setPaymentDetails] = useState({
    paypalEmail: "",
    cardHolder: "",
    cardNumber: "",
    cardExpiry: "",
    cardCvc: "",
    klarnaBirthDate: ""
  });
  const paymentOptions = [
    {
      id: "Apple Pay",
      content: (
        <span className="inline-flex items-center gap-1 text-black">
          <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 fill-current">
            <path d="M16.74 12.33c.02-2.13 1.74-3.15 1.82-3.2-1-1.46-2.55-1.66-3.1-1.68-1.32-.14-2.58.78-3.25.78-.68 0-1.72-.76-2.83-.74-1.45.02-2.78.84-3.52 2.13-1.5 2.6-.38 6.45 1.08 8.56.72 1.04 1.57 2.2 2.7 2.16 1.08-.04 1.5-.7 2.82-.7 1.33 0 1.7.7 2.85.67 1.18-.02 1.93-1.06 2.64-2.11.82-1.2 1.15-2.36 1.17-2.42-.03-.01-2.25-.87-2.23-3.45zM14.6 6.02c.6-.72 1-1.72.89-2.72-.87.03-1.93.58-2.56 1.3-.57.65-1.06 1.67-.93 2.65.97.07 1.97-.49 2.6-1.23z" />
          </svg>
          <span className="text-xs font-semibold">Pay</span>
        </span>
      )
    },
    {
      id: "PayPal",
      content: (
        <span className="text-xs font-black tracking-tight">
          <span className="text-[#003087]">Pay</span>
          <span className="text-[#009CDE]">Pal</span>
        </span>
      )
    },
    {
      id: "Visa",
      content: (
        <span className="-skew-x-12 text-xs font-black italic tracking-tight text-[#1A1F71]">
          VISA
        </span>
      )
    },
    {
      id: "Mastercard",
      content: (
        <span className="inline-flex items-center gap-1.5 text-[#1f2937]">
          <span className="relative inline-flex w-5 items-center">
            <span className="h-2.5 w-2.5 rounded-full bg-[#EB001B]" />
            <span className="-ml-1 h-2.5 w-2.5 rounded-full bg-[#F79E1B]" />
          </span>
          <span className="text-[10px] font-semibold tracking-tight">Mastercard</span>
        </span>
      )
    },
    {
      id: "Klarna",
      content: (
        <span className="rounded bg-[#FFB3C7] px-1.5 py-0.5 text-[10px] font-black lowercase text-[#111827]">
          klarna.
        </span>
      )
    }
  ];

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      setUserId(data.user?.id ?? null);
    });
    const navEntry = performance.getEntriesByType("navigation")[0] as
      | PerformanceNavigationTiming
      | undefined;
    if (navEntry?.type === "reload") {
      window.localStorage.removeItem(PROMO_STORAGE_KEY);
      setAppliedPromoCode("");
      return;
    }
    const savedPromoCode = window.localStorage.getItem(PROMO_STORAGE_KEY) || "";
    setAppliedPromoCode(savedPromoCode);
  }, []);

  useEffect(() => {
    setValidatedReady(false);
  }, [form, paymentDetails, delivery, paymentMethod, items.length]);

  useEffect(() => {
    if (!paymentSuccess) return;
    setShowConfetti(true);
    setPaySuccessAnimating(true);
    const payAnimTimeoutId = window.setTimeout(() => {
      setPaySuccessAnimating(false);
    }, 3200);
    const timeoutId = window.setTimeout(() => {
      setShowConfetti(false);
    }, 4200);
    return () => {
      window.clearTimeout(timeoutId);
      window.clearTimeout(payAnimTimeoutId);
    };
  }, [paymentSuccess]);

  function setField<K extends keyof typeof form>(key: K, value: (typeof form)[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function setPaymentField<K extends keyof typeof paymentDetails>(
    key: K,
    value: (typeof paymentDetails)[K]
  ) {
    setPaymentDetails((prev) => ({ ...prev, [key]: value }));
  }

  const requiredValues = [
    form.firstName,
    form.lastName,
    form.email,
    form.street,
    form.houseNumber,
    form.postalCode,
    form.city,
    form.country
  ];
  const isEmailOk = isValidEmail(form.email);
  const isFormComplete = requiredValues.every((value) => value.trim().length > 0);
  const isFormValid = isFormComplete && isEmailOk && items.length > 0;
  const totalWithShipping = total + (delivery === "standard" ? 0 : 19);
  const discountRate = getDiscountRateFromCode(appliedPromoCode);
  const discountAmount = totalWithShipping * discountRate;
  const payableTotal = Math.max(totalWithShipping - discountAmount, 0);
  const newsletterReady = newsletterOptIn && isEmailOk;
  const confettiPieces = useMemo(
    () =>
      Array.from({ length: 24 }, (_, index) => ({
        id: index,
        left: `${(index / 24) * 100}%`,
        delay: `${(index % 7) * 0.06}s`,
        duration: `${2.4 + (index % 6) * 0.28}s`,
        color: ["#44a7e0", "#10b981", "#f59e0b", "#ef4444", "#a78bfa"][index % 5]
      })),
    []
  );

  function validatePaymentDetails() {
    if (paymentMethod === "PayPal") {
      const email = paymentDetails.paypalEmail || form.email;
      if (!isValidEmail(email)) {
        return "Bitte eine gültige PayPal-E-Mail eingeben.";
      }
    }

    if (paymentMethod === "Visa" || paymentMethod === "Mastercard") {
      const digits = paymentDetails.cardNumber.replace(/\s+/g, "");
      if (!paymentDetails.cardHolder.trim()) {
        return "Bitte Karteninhaber angeben.";
      }
      if (!/^\d{12,19}$/.test(digits)) {
        return "Bitte eine gültige Kartennummer eingeben.";
      }
      if (!/^\d{2}\/\d{2}$/.test(paymentDetails.cardExpiry.trim())) {
        return "Ablaufdatum bitte im Format MM/JJ angeben.";
      }
      if (!/^\d{3,4}$/.test(paymentDetails.cardCvc.trim())) {
        return "Bitte einen gültigen CVC eingeben.";
      }
    }

    if (paymentMethod === "Klarna" && !paymentDetails.klarnaBirthDate) {
      return "Bitte Geburtsdatum für Klarna eingeben.";
    }

    return null;
  }

  function handleValidateCheckout() {
    setPaymentSuccess(null);
    const requiredValues = [
      form.firstName,
      form.lastName,
      form.email,
      form.street,
      form.houseNumber,
      form.postalCode,
      form.city,
      form.country
    ];
    if (items.length === 0) {
      setStatus("Dein Warenkorb ist leer.");
      setValidatedReady(false);
      return;
    }
    if (requiredValues.some((value) => value.trim().length === 0)) {
      setStatus("Bitte alle Pflichtfelder mit * ausfüllen.");
      setValidatedReady(false);
      return;
    }
    if (!/\d/.test(form.postalCode)) {
      setStatus("Bitte bei der PLZ mindestens eine Zahl angeben.");
      setValidatedReady(false);
      return;
    }
    if (!/\d/.test(form.houseNumber)) {
      setStatus("Bitte bei der Hausnummer mindestens eine Zahl angeben (z. B. 12A).");
      setValidatedReady(false);
      return;
    }
    if (!isValidEmail(form.email)) {
      setStatus("Bitte eine gültige E-Mail eingeben.");
      setValidatedReady(false);
      return;
    }
    const paymentError = validatePaymentDetails();
    if (paymentError) {
      setStatus(paymentError);
      setValidatedReady(false);
      return;
    }
    setValidatedReady(true);
    setStatus("Alles korrekt ausgefüllt. Du kannst jetzt bezahlen.");
  }

  async function handleOrder() {
    setStatus(null);
    setPaymentSuccess(null);
    if (!validatedReady || !isFormValid) {
      handleValidateCheckout();
      return;
    }

    setLoading(true);
    try {
      let orderStored = false;

      const { data } = await supabase.auth.getSession();
      const token = data.session?.access_token;
      if (token && userId) {
        await createOrder(
          {
            user_id: userId,
            status: "created",
            total: payableTotal,
            items: items.map((item) => ({
              product_id: item.product.id,
              name: item.product.name,
              price: item.product.price,
              quantity: item.quantity
            }))
          },
          token
        );
        orderStored = true;
      } else {
        const guestOrdersRaw = window.localStorage.getItem("guestOrders");
        const guestOrders = guestOrdersRaw ? JSON.parse(guestOrdersRaw) : [];
        guestOrders.push({
          id: `guest-${Date.now()}`,
          createdAt: new Date().toISOString(),
          contact: {
            firstName: form.firstName,
            lastName: form.lastName,
            email: form.email,
            phone: form.phone
          },
          address: {
            street: form.street,
            houseNumber: form.houseNumber,
            postalCode: form.postalCode,
            city: form.city,
            country: form.country
          },
          delivery,
          paymentMethod,
          newsletterOptIn,
          total: payableTotal,
          items: items.map((item) => ({
            productId: item.product.id,
            name: item.product.name,
            price: item.product.price,
            quantity: item.quantity
          }))
        });
        window.localStorage.setItem("guestOrders", JSON.stringify(guestOrders));
        orderStored = true;
      }

      let newsletterNote = "";
      if (newsletterOptIn) {
        const newsletterResponse = await fetch("/api/newsletter/subscribe", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: form.email, consent: true })
        });
        if (newsletterResponse.ok) {
          window.localStorage.setItem("newsletterPromoCode", "PLUG10");
          newsletterNote =
            " Dein 10% Rabattcode (PLUG10) wurde per E-Mail für die nächste Bestellung versendet.";
        } else {
          newsletterNote =
            " Newsletter konnte nicht aktiviert werden. Bitte später erneut versuchen.";
        }
      }

      if (orderStored) {
        clear();
        setValidatedReady(false);
        setPaymentSuccess(
          newsletterNote.trim() || "Vielen Dank für deinen Einkauf bei Plug & Scrub."
        );
      }
    } catch {
      setStatus("Bestellung fehlgeschlagen.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="bg-hero-radial">
      <div className="container py-12">
        <div className="grid gap-10 lg:grid-cols-[1.4fr,1fr]">
          <div className="relative overflow-hidden rounded-3xl border border-black/10 bg-white p-8 shadow-soft">
            <h1 className="font-display text-3xl">Checkout</h1>
            <p className="mt-2 text-sm text-muted">
              Bitte prüfe deine Angaben, bevor du bestellst.
            </p>

            <div className="mt-8 grid gap-4">
              <h2 className="flex items-center gap-2 text-sm font-semibold uppercase text-muted">
                <User size={16} />
                1. Kontaktinformationen
              </h2>
              <div className="grid gap-3 md:grid-cols-2">
                <label className="grid gap-1 text-xs text-muted">
                  <span>Vorname *</span>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
                    <input
                      value={form.firstName}
                      onChange={(event) => setField("firstName", event.target.value)}
                      placeholder="Vorname"
                      className="w-full rounded-lg border border-black/10 bg-white py-2 pl-10 pr-3 text-sm"
                    />
                  </div>
                </label>
                <label className="grid gap-1 text-xs text-muted">
                  <span>Nachname *</span>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
                    <input
                      value={form.lastName}
                      onChange={(event) => setField("lastName", event.target.value)}
                      placeholder="Nachname"
                      className="w-full rounded-lg border border-black/10 bg-white py-2 pl-10 pr-3 text-sm"
                    />
                  </div>
                </label>
                <label className="grid gap-1 text-xs text-muted">
                  <span>E-Mail *</span>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
                    <input
                      value={form.email}
                      onChange={(event) => setField("email", event.target.value)}
                      placeholder="E-Mail"
                      className="w-full rounded-lg border border-black/10 bg-white py-2 pl-10 pr-3 text-sm"
                    />
                  </div>
                </label>
                <label className="grid gap-1 text-xs text-muted">
                  <span>Telefon</span>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
                    <input
                      value={form.phone}
                      onChange={(event) => setField("phone", event.target.value)}
                      placeholder="Telefon"
                      className="w-full rounded-lg border border-black/10 bg-white py-2 pl-10 pr-3 text-sm"
                    />
                  </div>
                </label>
              </div>
            </div>

            <div className="mt-8 grid gap-4">
              <h2 className="flex items-center gap-2 text-sm font-semibold uppercase text-muted">
                <Truck size={16} />
                2. Adresse
              </h2>
              <div className="grid gap-3 md:grid-cols-6">
                <label className="grid gap-1 text-xs text-muted md:col-span-4">
                  <span>Straße *</span>
                  <input
                    value={form.street}
                    onChange={(event) => setField("street", event.target.value)}
                    placeholder="Straße"
                    className="w-full rounded-lg border border-black/10 bg-white px-3 py-2 text-sm"
                  />
                </label>
                <label className="grid gap-1 text-xs text-muted md:col-span-2">
                  <span>Nr. *</span>
                  <input
                    value={form.houseNumber}
                    onChange={(event) => setField("houseNumber", event.target.value)}
                    placeholder="12A"
                    pattern=".*\\d.*"
                    title="Die Hausnummer muss mindestens eine Zahl enthalten, z. B. 12A."
                    className="w-full rounded-lg border border-black/10 bg-white px-3 py-2 text-sm"
                  />
                </label>
                <label className="grid gap-1 text-xs text-muted md:col-span-2">
                  <span>PLZ *</span>
                  <input
                    value={form.postalCode}
                    onChange={(event) => setField("postalCode", event.target.value)}
                    placeholder="04109"
                    pattern=".*\\d.*"
                    title="Die PLZ muss mindestens eine Zahl enthalten."
                    className="w-full rounded-lg border border-black/10 bg-white px-3 py-2 text-sm"
                  />
                </label>
                <label className="grid gap-1 text-xs text-muted md:col-span-2">
                  <span>Stadt *</span>
                  <input
                    value={form.city}
                    onChange={(event) => setField("city", event.target.value)}
                    placeholder="Leipzig"
                    className="w-full rounded-lg border border-black/10 bg-white px-3 py-2 text-sm"
                  />
                </label>
                <label className="grid gap-1 text-xs text-muted md:col-span-2">
                  <span>Land *</span>
                  <input
                    value={form.country}
                    onChange={(event) => setField("country", event.target.value)}
                    placeholder="Deutschland"
                    className="w-full rounded-lg border border-black/10 bg-white px-3 py-2 text-sm"
                  />
                </label>
              </div>
            </div>

            <div className="mt-8 grid gap-4">
              <h2 className="flex items-center gap-2 text-sm font-semibold uppercase text-muted">
                <Truck size={16} />
                3. Lieferung
              </h2>
              <div className="flex flex-wrap gap-3">
                {[
                  { id: "standard", label: "Standard (2-4 Tage)" },
                  { id: "express", label: "Express (1-2 Tage)" },
                  { id: "sametag", label: "Same-day" }
                ].map((option) => (
                  <button
                    key={option.id}
                    onClick={() => setDelivery(option.id)}
                    className={`rounded-xl border px-4 py-2 text-sm ${
                      delivery === option.id
                        ? "border-primary bg-mist"
                        : "border-black/10 bg-white"
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      {option.id === "standard" && <Package size={14} />}
                      {option.id === "express" && <Truck size={14} />}
                      {option.id === "sametag" && <Zap size={14} />}
                      {option.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-8 grid gap-4">
              <h2 className="flex items-center gap-2 text-sm font-semibold uppercase text-muted">
                <CreditCard size={16} />
                4. Zahlung
              </h2>
              <div className="flex flex-wrap gap-3">
                {paymentOptions.map((method) => (
                  <button
                    key={method.id}
                    onClick={() => {
                      setPaymentMethod(method.id);
                      if (method.id === "PayPal" && !paymentDetails.paypalEmail) {
                        setPaymentField("paypalEmail", form.email);
                      }
                    }}
                    className={`rounded-xl border px-4 py-2 text-sm transition ${
                      paymentMethod === method.id
                        ? "border-primary bg-mist text-ink"
                        : "border-black/10 bg-white text-muted"
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <span className="inline-flex min-h-6 min-w-[74px] items-center justify-center rounded-md bg-white px-2 py-1">
                        {method.content}
                      </span>
                    </span>
                  </button>
                ))}
              </div>
              {paymentMethod === "PayPal" && (
                <div className="grid gap-2 rounded-xl border border-black/10 bg-mist p-4">
                  <label className="grid gap-1 text-xs text-muted">
                    <span>PayPal-E-Mail *</span>
                    <input
                      value={paymentDetails.paypalEmail}
                      onChange={(event) => setPaymentField("paypalEmail", event.target.value)}
                      placeholder="paypal@email.de"
                      className="w-full rounded-lg border border-black/10 bg-white px-3 py-2 text-sm"
                    />
                  </label>
                </div>
              )}
              {(paymentMethod === "Visa" || paymentMethod === "Mastercard") && (
                <div className="grid gap-3 rounded-xl border border-black/10 bg-mist p-4 md:grid-cols-2">
                  <label className="grid gap-1 text-xs text-muted md:col-span-2">
                    <span>Karteninhaber *</span>
                    <input
                      value={paymentDetails.cardHolder}
                      onChange={(event) => setPaymentField("cardHolder", event.target.value)}
                      placeholder="Max Mustermann"
                      className="w-full rounded-lg border border-black/10 bg-white px-3 py-2 text-sm"
                    />
                  </label>
                  <label className="grid gap-1 text-xs text-muted md:col-span-2">
                    <span>Kartennummer *</span>
                    <input
                      value={paymentDetails.cardNumber}
                      onChange={(event) => setPaymentField("cardNumber", event.target.value)}
                      placeholder="1234 5678 9012 3456"
                      className="w-full rounded-lg border border-black/10 bg-white px-3 py-2 text-sm"
                    />
                  </label>
                  <label className="grid gap-1 text-xs text-muted">
                    <span>Ablauf (MM/JJ) *</span>
                    <input
                      value={paymentDetails.cardExpiry}
                      onChange={(event) => setPaymentField("cardExpiry", event.target.value)}
                      placeholder="09/27"
                      className="w-full rounded-lg border border-black/10 bg-white px-3 py-2 text-sm"
                    />
                  </label>
                  <label className="grid gap-1 text-xs text-muted">
                    <span>CVC *</span>
                    <input
                      value={paymentDetails.cardCvc}
                      onChange={(event) => setPaymentField("cardCvc", event.target.value)}
                      placeholder="123"
                      className="w-full rounded-lg border border-black/10 bg-white px-3 py-2 text-sm"
                    />
                  </label>
                </div>
              )}
              {paymentMethod === "Klarna" && (
                <div className="grid gap-2 rounded-xl border border-black/10 bg-mist p-4">
                  <label className="grid gap-1 text-xs text-muted">
                    <span>Geburtsdatum *</span>
                    <input
                      type="date"
                      value={paymentDetails.klarnaBirthDate}
                      onChange={(event) => setPaymentField("klarnaBirthDate", event.target.value)}
                      className="w-full rounded-lg border border-black/10 bg-white px-3 py-2 text-sm"
                    />
                  </label>
                </div>
              )}
              {paymentMethod === "Apple Pay" && (
                <div className="rounded-xl border border-black/10 bg-mist p-4 text-xs text-muted">
                  Apple Pay wird im nächsten Schritt auf deinem kompatiblen Gerät bestätigt.
                </div>
              )}
              <label
                className={`mt-2 flex items-start gap-3 rounded-xl border px-4 py-3 text-sm transition-all duration-300 ${
                  newsletterReady
                    ? "scale-[1.01] border-emerald-400 bg-emerald-50 shadow-[0_0_0_2px_rgba(16,185,129,0.15)]"
                    : "border-primary/30 bg-primary/10"
                }`}
              >
                <input
                  type="checkbox"
                  checked={newsletterOptIn}
                  onChange={(event) => setNewsletterOptIn(event.target.checked)}
                  disabled={!form.email.trim()}
                  className="mt-1 h-4 w-4 accent-primary disabled:cursor-not-allowed disabled:opacity-50"
                />
                <span className={newsletterReady ? "text-emerald-700" : "text-muted"}>
                  Newsletter aktivieren (E-Mail wird aus deinen Kontaktdaten
                  übernommen) und <strong>10% Rabattcode</strong> für die
                  nächste Bestellung per E-Mail erhalten.
                </span>
                <span
                  className={`ml-auto rounded-full px-2 py-0.5 text-[10px] font-semibold transition-all duration-300 ${
                    newsletterReady
                      ? "translate-y-0 bg-emerald-600 text-white opacity-100"
                      : "translate-y-1 bg-transparent text-transparent opacity-0"
                  }`}
                >
                  Aktiv ✓
                </span>
              </label>
              {!form.email.trim() && (
                <p className="text-xs text-muted">
                  Gib zuerst deine E-Mail ein, um den Newsletter zu aktivieren.
                </p>
              )}
            </div>

            <Button
              className={`mt-8 transition-all duration-300 ${
                validatedReady ? "bg-emerald-600 hover:bg-emerald-600" : ""
              }`}
              type="button"
              onClick={handleValidateCheckout}
            >
              <span className="inline-flex items-center gap-2">
                {validatedReady ? "Pflichtfelder geprüft" : "Pflichtfelder prüfen"}
                <span
                  className={`inline-flex h-5 w-5 items-center justify-center rounded-full bg-white/20 text-xs transition-all duration-300 ${
                    validatedReady ? "scale-100 opacity-100" : "scale-75 opacity-0"
                  }`}
                >
                  ✓
                </span>
              </span>
            </Button>
            {status && <p className="mt-4 text-sm text-muted">{status}</p>}
          </div>

          <div className="rounded-3xl border border-black/10 bg-white p-8 shadow-soft">
            <div className="rounded-2xl bg-mist p-5">
              <p className="flex items-center gap-2 text-xs text-muted">
                <ShieldCheck size={14} />
                Deine Karte
              </p>
              <p className="mt-2 text-lg font-semibold text-ink">**** 5478</p>
              <p className="text-xs text-muted">Exp 09/27</p>
            </div>
            <div className="mt-6">
              <div className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-2">
                  <Package size={14} />
                  Artikel
                </span>
                <span>{items.length}</span>
              </div>
              <div className="mt-2 flex items-center justify-between text-sm">
                <span className="flex items-center gap-2">
                  <CreditCard size={14} />
                  Zwischensumme
                </span>
                <span className="text-primary">{total.toFixed(2)} EUR</span>
              </div>
              <div className="mt-2 flex items-center justify-between text-sm">
                <span className="flex items-center gap-2">
                  <Truck size={14} />
                  Versand
                </span>
                <span className="text-primary">
                  {delivery === "standard" ? "0.00" : "19.00"} EUR
                </span>
              </div>
              {discountRate > 0 && (
                <div className="mt-2 flex items-center justify-between text-sm">
                  <span>Rabatt ({Math.round(discountRate * 100)}%)</span>
                  <span className="text-primary">- {discountAmount.toFixed(2)} EUR</span>
                </div>
              )}
              <div className="mt-4 flex items-center justify-between text-lg font-semibold">
                <span>Total</span>
                <span className="text-primary">
                  {payableTotal.toFixed(2)} EUR
                </span>
              </div>
            </div>
            <Button
              className={`mt-6 w-full transition-all duration-300 ${
                paySuccessAnimating ? "pointer-events-none" : ""
              }`}
              onClick={handleOrder}
              disabled={loading || !validatedReady || paySuccessAnimating}
            >
              {loading ? (
                "Verarbeite..."
              ) : paySuccessAnimating ? (
                <span className="pay-cta-flow" aria-hidden="true">
                  <span className="pay-cta-check">✓</span>
                  <span className="pay-cta-box">
                    <span className="pay-cta-box-check">✓</span>
                  </span>
                  <span className="pay-cta-truck">
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3 6h10v9H3z" />
                      <path d="M13 9h4l4 3v3h-8z" />
                      <circle cx="8" cy="17" r="1.8" />
                      <circle cx="18" cy="17" r="1.8" />
                    </svg>
                  </span>
                </span>
              ) : (
                "Bezahlen"
              )}
            </Button>
            {paymentSuccess && (
              <div className="mt-4 rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-3 text-emerald-800">
                <p className="text-base font-bold md:text-lg">
                  Herzlichen Glückwunsch zu deiner Bestellung!
                </p>
                <p className="mt-1 text-sm">
                  Deine Zahlung war erfolgreich und deine Bestellung wird jetzt vorbereitet.
                </p>
                <p className="mt-1 text-sm">
                  Die Bestellbestätigung wird per E-Mail an dich gesendet.
                </p>
                <p className="mt-2 text-xs text-emerald-700/90">{paymentSuccess}</p>
              </div>
            )}
            {showConfetti && (
              <div className="confetti-burst" aria-hidden="true">
                {confettiPieces.map((piece) => (
                  <span
                    key={piece.id}
                    className="confetti-piece"
                    style={
                      {
                        left: piece.left,
                        animationDelay: piece.delay,
                        animationDuration: piece.duration,
                        backgroundColor: piece.color
                      } as CSSProperties
                    }
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
