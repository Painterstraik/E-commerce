"use client";

import { useEffect, useState } from "react";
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

export default function CheckoutPage() {
  const { items, total, clear } = useCart();
  const [userId, setUserId] = useState<string | null>(null);
  const [status, setStatus] = useState<string | null>(null);
  const [delivery, setDelivery] = useState("standard");
  const [paymentMethod, setPaymentMethod] = useState("Apple Pay");

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      setUserId(data.user?.id ?? null);
    });
  }, []);

  async function handleOrder() {
    if (!userId) {
      setStatus("Bitte einloggen, um zu bestellen.");
      return;
    }
    try {
      const { data } = await supabase.auth.getSession();
      const token = data.session?.access_token;
      if (!token) {
        setStatus("Bitte einloggen, um zu bestellen.");
        return;
      }
      await createOrder(
        {
          user_id: userId,
          status: "created",
          total,
          items: items.map((item) => ({
            product_id: item.product.id,
            name: item.product.name,
            price: item.product.price,
            quantity: item.quantity
          }))
        },
        token
      );
      clear();
      setStatus("Bestellung erstellt. Zahlung wird manuell simuliert.");
    } catch {
      setStatus("Bestellung fehlgeschlagen.");
    }
  }

  return (
    <div className="bg-hero-radial">
      <div className="container py-12">
        <div className="grid gap-10 lg:grid-cols-[1.4fr,1fr]">
          <div className="rounded-3xl border border-black/10 bg-white p-8 shadow-soft">
            <h1 className="font-display text-3xl">Checkout</h1>
            <p className="mt-2 text-sm text-muted">
              Bitte pruefe deine Angaben, bevor du bestellst.
            </p>

            <div className="mt-8 grid gap-4">
              <h2 className="flex items-center gap-2 text-sm font-semibold uppercase text-muted">
                <User size={16} />
                1. Kontaktinformationen
              </h2>
              <div className="grid gap-3 md:grid-cols-2">
                <div className="relative">
                  <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
                  <input
                    placeholder="Vorname"
                    className="w-full rounded-lg border border-black/10 bg-white py-2 pl-10 pr-3 text-sm"
                  />
                </div>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
                  <input
                    placeholder="Nachname"
                    className="w-full rounded-lg border border-black/10 bg-white py-2 pl-10 pr-3 text-sm"
                  />
                </div>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
                  <input
                    placeholder="Email"
                    className="w-full rounded-lg border border-black/10 bg-white py-2 pl-10 pr-3 text-sm"
                  />
                </div>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
                  <input
                    placeholder="Telefon"
                    className="w-full rounded-lg border border-black/10 bg-white py-2 pl-10 pr-3 text-sm"
                  />
                </div>
              </div>
            </div>

            <div className="mt-8 grid gap-4">
              <h2 className="flex items-center gap-2 text-sm font-semibold uppercase text-muted">
                <Truck size={16} />
                2. Lieferung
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
                3. Zahlung
              </h2>
              <div className="flex flex-wrap gap-3">
                {["Apple Pay", "PayPal", "Kreditkarte"].map((method) => (
                  <button
                    key={method}
                    onClick={() => setPaymentMethod(method)}
                    className={`rounded-xl border px-4 py-2 text-sm transition ${
                      paymentMethod === method
                        ? "border-primary bg-mist text-ink"
                        : "border-black/10 bg-white text-muted"
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      {method === "Apple Pay" && <ShieldCheck size={14} />}
                      {method === "PayPal" && <Package size={14} />}
                      {method === "Kreditkarte" && <CreditCard size={14} />}
                      {method}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <Button className="mt-8" onClick={handleOrder}>
              Bestellung abschliessen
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
                <span>{total.toFixed(2)} EUR</span>
              </div>
              <div className="mt-2 flex items-center justify-between text-sm">
                <span className="flex items-center gap-2">
                  <Truck size={14} />
                  Versand
                </span>
                <span>{delivery === "standard" ? "0.00" : "19.00"} EUR</span>
              </div>
              <div className="mt-4 flex items-center justify-between text-lg font-semibold">
                <span>Total</span>
                <span>
                  {(total + (delivery === "standard" ? 0 : 19)).toFixed(2)} EUR
                </span>
              </div>
            </div>
            <Button className="mt-6 w-full" onClick={handleOrder}>
              Bezahlen
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
