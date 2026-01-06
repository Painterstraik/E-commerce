"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { useCart } from "@/lib/cart";
import { Button } from "@/components/ui/button";
import { createOrder } from "@/lib/api";

export default function CheckoutPage() {
  const { items, total, clear } = useCart();
  const [userId, setUserId] = useState<string | null>(null);
  const [status, setStatus] = useState<string | null>(null);
  const [delivery, setDelivery] = useState("standard");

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
              <h2 className="text-sm font-semibold uppercase text-muted">
                1. Kontaktinformationen
              </h2>
              <div className="grid gap-3 md:grid-cols-2">
                <input
                  placeholder="Vorname"
                  className="rounded-lg border border-black/10 bg-white px-3 py-2 text-sm"
                />
                <input
                  placeholder="Nachname"
                  className="rounded-lg border border-black/10 bg-white px-3 py-2 text-sm"
                />
                <input
                  placeholder="Email"
                  className="rounded-lg border border-black/10 bg-white px-3 py-2 text-sm"
                />
                <input
                  placeholder="Telefon"
                  className="rounded-lg border border-black/10 bg-white px-3 py-2 text-sm"
                />
              </div>
            </div>

            <div className="mt-8 grid gap-4">
              <h2 className="text-sm font-semibold uppercase text-muted">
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
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-8 grid gap-4">
              <h2 className="text-sm font-semibold uppercase text-muted">
                3. Zahlung
              </h2>
              <div className="flex flex-wrap gap-3">
                {["Apple Pay", "PayPal", "Kreditkarte"].map((method) => (
                  <button
                    key={method}
                    className="rounded-xl border border-black/10 bg-white px-4 py-2 text-sm"
                  >
                    {method}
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
              <p className="text-xs text-muted">Deine Karte</p>
              <p className="mt-2 text-lg font-semibold text-ink">**** 5478</p>
              <p className="text-xs text-muted">Exp 09/27</p>
            </div>
            <div className="mt-6">
              <div className="flex items-center justify-between text-sm">
                <span>Artikel</span>
                <span>{items.length}</span>
              </div>
              <div className="mt-2 flex items-center justify-between text-sm">
                <span>Zwischensumme</span>
                <span>{total.toFixed(2)} EUR</span>
              </div>
              <div className="mt-2 flex items-center justify-between text-sm">
                <span>Versand</span>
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
