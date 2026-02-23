"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ShoppingCart, CreditCard, PackageCheck, Mail } from "lucide-react";
import { useCart } from "@/lib/cart";
import { Button } from "@/components/ui/button";
import { normalizeGermanText } from "@/lib/utils";

const PROMO_STORAGE_KEY = "newsletterPromoCode";

function getDiscountRateFromCode(code: string) {
  const normalized = code.trim().toLowerCase();
  if (normalized === "bestandeneinsnull") return 1;
  if (normalized === "plug10") return 0.1;
  return 0;
}

export default function CartPage() {
  const { items, removeItem, updateQty, total } = useCart();
  const today = new Date();
  const [couponInput, setCouponInput] = useState("");
  const [appliedCode, setAppliedCode] = useState("");
  const [couponStatus, setCouponStatus] = useState<string | null>(null);

  useEffect(() => {
    const navEntry = performance.getEntriesByType("navigation")[0] as
      | PerformanceNavigationTiming
      | undefined;
    if (navEntry?.type === "reload") {
      window.localStorage.removeItem(PROMO_STORAGE_KEY);
      setAppliedCode("");
      setCouponInput("");
      return;
    }

    const saved = window.localStorage.getItem(PROMO_STORAGE_KEY) || "";
    if (saved) {
      setAppliedCode(saved);
      setCouponInput(saved);
    }
  }, []);

  const discountRate = useMemo(() => getDiscountRateFromCode(appliedCode), [appliedCode]);
  const discountAmount = total * discountRate;
  const finalTotal = Math.max(total - discountAmount, 0);

  function getDeliveryDate(productId: string) {
    let hash = 0;
    for (let i = 0; i < productId.length; i += 1) {
      hash = (hash * 31 + productId.charCodeAt(i)) % 1000;
    }
    const days = (hash % 5) + 2;
    const delivery = new Date(today);
    delivery.setDate(today.getDate() + days);
    const dd = String(delivery.getDate()).padStart(2, "0");
    const mm = String(delivery.getMonth() + 1).padStart(2, "0");
    const yyyy = delivery.getFullYear();
    return `${dd}.${mm}.${yyyy}`;
  }

  function applyCoupon() {
    const normalized = couponInput.trim().toLowerCase();
    const rate = getDiscountRateFromCode(normalized);

    if (!normalized) {
      setCouponStatus("Bitte Gutscheincode eingeben.");
      return;
    }

    if (rate <= 0) {
      setCouponStatus("Code ungültig.");
      return;
    }

    setAppliedCode(normalized);
    window.localStorage.setItem(PROMO_STORAGE_KEY, normalized);
    if (normalized === "bestandeneinsnull") {
      setCouponStatus("Easter Egg aktiv: 100% Rabatt angewendet.");
    } else {
      setCouponStatus("Gutschein erfolgreich angewendet.");
    }
  }

  return (
    <div className="bg-hero-radial">
      <div className="container py-12">
        <div className="rounded-3xl border border-black/10 bg-white p-8 shadow-soft">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4 text-sm text-muted">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-white">
                <ShoppingCart size={16} />
              </span>
              Warenkorb
              <span className="hidden text-muted md:inline">———</span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-black/10">
                <CreditCard size={16} />
              </span>
              Kasse
              <span className="hidden text-muted md:inline">———</span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-black/10">
                <PackageCheck size={16} />
              </span>
              Bestellung
            </div>
            <Link href="/products" className="text-sm text-primary">
              Zurück zum Shop
            </Link>
          </div>

          <div className="mt-8 grid gap-8 lg:grid-cols-[1.6fr,1fr]">
            <div className="rounded-3xl border border-black/10 bg-white p-6 shadow-soft">
              <div className="flex items-center justify-between border-b border-black/10 pb-3 text-sm text-muted">
                <span>Produkt</span>
                <span>Gesamt</span>
              </div>
              {items.length === 0 ? (
                <div className="mt-6 rounded-2xl border border-black/10 bg-mist p-6 text-sm text-muted">
                  Dein Warenkorb ist leer. Entdecke unsere beliebtesten Systeme
                  oder Reinigungskits.
                </div>
              ) : (
                <div className="mt-6 grid gap-4">
                  {items.map((item) => (
                    <div
                      key={item.product.id}
                      className="flex flex-col gap-4 rounded-2xl border border-black/10 bg-mist p-4 md:flex-row md:items-center md:justify-between"
                    >
                      <div className="flex items-center gap-4">
                        <div
                          className="h-20 w-24 rounded-lg bg-cover bg-center"
                          style={
                            item.product.image_url
                              ? { backgroundImage: `url(${item.product.image_url})` }
                              : undefined
                          }
                        />
                        <div>
                          <h3 className="font-display text-lg">
                            {item.product.name}
                          </h3>
                          <p className="text-xs text-muted">
                            {normalizeGermanText(item.product.description)}
                          </p>
                          <p className="mt-1 text-xs text-muted">
                            Lieferung: {getDeliveryDate(item.product.id)}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <button
                          className="h-8 w-8 rounded-full border border-black/10"
                          onClick={() =>
                            updateQty(item.product.id, item.quantity - 1)
                          }
                        >
                          -
                        </button>
                        <span className="min-w-[24px] text-center text-sm">
                          {item.quantity}
                        </span>
                        <button
                          className="h-8 w-8 rounded-full border border-black/10"
                          onClick={() =>
                            updateQty(item.product.id, item.quantity + 1)
                          }
                        >
                          +
                        </button>
                        <p className="ml-3 text-sm font-semibold text-primary">
                          {(item.product.price * item.quantity).toFixed(2)} EUR
                        </p>
                        <button
                          className="ml-2 text-xs text-muted hover:text-ink"
                          onClick={() => removeItem(item.product.id)}
                        >
                          Entfernen
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="rounded-3xl border border-black/10 bg-blue p-6 text-white shadow-soft">
              <h2 className="font-display text-xl">Bestellübersicht</h2>
              <div className="mt-6 grid gap-2 text-sm">
                <div className="flex items-center justify-between">
                  <span>Zwischensumme</span>
                  <span className="text-white">{total.toFixed(2)} EUR</span>
                </div>
                {discountRate > 0 && (
                  <div className="flex items-center justify-between">
                    <span>Rabatt ({Math.round(discountRate * 100)}%)</span>
                    <span className="text-white">- {discountAmount.toFixed(2)} EUR</span>
                  </div>
                )}
                <div className="flex items-center justify-between">
                  <span>Mehrwertsteuer</span>
                  <span className="text-white">0.00 EUR</span>
                </div>
              </div>
              <div className="mt-6 rounded-2xl bg-blue/80 p-4">
                <p className="text-xs text-white/80">Gutschein</p>
                <div className="mt-2 flex items-center gap-2">
                  <input
                    value={couponInput}
                    onChange={(event) => setCouponInput(event.target.value)}
                    placeholder="z.B. bestandeneinsnull"
                    className="w-full rounded-lg border border-white/20 bg-transparent px-3 py-2 text-sm text-white placeholder:text-white/60"
                  />
                  <button
                    type="button"
                    onClick={applyCoupon}
                    className="rounded-lg bg-white/10 px-3 py-2 text-sm"
                  >
                    +
                  </button>
                </div>
                {couponStatus && (
                  <p className="mt-2 text-xs text-white/85">{couponStatus}</p>
                )}
              </div>
              <div className="mt-4 rounded-2xl border border-white/20 bg-white/10 p-4">
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-7 w-7 items-center justify-center rounded-full bg-white/15">
                    <Mail size={14} />
                  </span>
                  <div>
                    <p className="text-sm font-semibold">
                      Newsletter-Vorteil sichern
                    </p>
                    <p className="mt-1 text-xs text-white/80">
                      Erhalte exklusive Angebote und einen geldwerten Vorteil fur
                      deinen Einkauf.
                    </p>
                    <Link
                      href="/#newsletter"
                      className="mt-2 inline-flex text-xs font-semibold text-white underline underline-offset-2 hover:text-white/85"
                    >
                      Zum Newsletter
                    </Link>
                  </div>
                </div>
              </div>
              <div className="mt-6 flex items-center justify-between text-lg font-semibold">
                <span>Gesamt</span>
                <span className="text-white">{finalTotal.toFixed(2)} EUR</span>
              </div>
              <Button asChild className="mt-6 w-full">
                <Link href="/checkout">Zur Kasse</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
