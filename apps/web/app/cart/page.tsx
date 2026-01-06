"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart";
import { Button } from "@/components/ui/button";

export default function CartPage() {
  const { items, removeItem, updateQty, total } = useCart();
  const today = new Date();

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

  return (
    <div className="bg-hero-radial">
      <div className="container py-12">
        <div className="rounded-3xl border border-black/10 bg-white p-8 shadow-soft">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4 text-sm text-muted">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-white">
                1
              </span>
              Cart
              <span className="hidden text-muted md:inline">———</span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-black/10">
                2
              </span>
              Checkout
              <span className="hidden text-muted md:inline">———</span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-black/10">
                3
              </span>
              Order
            </div>
            <Link href="/products" className="text-sm text-primary">
              Zurueck zum Shop
            </Link>
          </div>

          {items.length === 0 ? (
            <div className="mt-10 grid gap-8 lg:grid-cols-[4fr,1fr]">
              <div className="rounded-3xl border border-black/10 bg-white p-8 shadow-soft">
                <h2 className="font-display text-xl">Dein Warenkorb ist leer</h2>
                <p className="mt-2 text-sm text-muted">
                  Entdecke unsere beliebtesten Systeme oder Reinigungskits.
                </p>
                <div className="mt-6 rounded-2xl border border-black/10 bg-mist p-4">
                  <input
                    placeholder="Suche Produkte..."
                    className="w-full rounded-lg border border-black/10 bg-white px-3 py-2 text-sm"
                  />
                  <Button className="mt-3 w-full">Suchen</Button>
                </div>
                <div className="mt-4 flex gap-3">
                  <Button asChild>
                    <Link href="/products">Jetzt shoppen</Link>
                  </Button>
                  <Button variant="outline" asChild>
                    <Link href="/products?category=systems">Gaming PCs</Link>
                  </Button>
                </div>
              </div>
              <div className="rounded-3xl border border-black/10 bg-white p-8 shadow-soft">
                <h2 className="font-display text-xl">Quick Picks</h2>
                <p className="mt-2 text-sm text-muted">
                  Unsere Bestseller fuer einen schnellen Start.
                </p>
                <div className="mt-6 grid gap-3">
                  {[
                    "Aurora Gaming X",
                    "Creator Studio Z",
                    "Office Silent S"
                  ].map((item) => (
                    <div
                      key={item}
                      className="rounded-xl border border-black/10 bg-mist px-4 py-3 text-sm"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="mt-8 grid gap-8 lg:grid-cols-[1.6fr,1fr]">
              <div className="rounded-3xl border border-black/10 bg-white p-6 shadow-soft">
                <div className="flex items-center justify-between border-b border-black/10 pb-3 text-sm text-muted">
                  <span>Produkt</span>
                  <span>Total</span>
                </div>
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
                            {item.product.description}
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
              </div>

              <div className="rounded-3xl border border-black/10 bg-blue p-6 text-white shadow-soft">
                <h2 className="font-display text-xl">Order Summary</h2>
                <div className="mt-6 grid gap-2 text-sm">
                  <div className="flex items-center justify-between">
                    <span>Zwischensumme</span>
                    <span>{total.toFixed(2)} EUR</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>V.A.T</span>
                    <span>0.00 EUR</span>
                  </div>
                </div>
                <div className="mt-6 rounded-2xl bg-blue/80 p-4">
                  <p className="text-xs text-white/80">Coupon</p>
                  <div className="mt-2 flex items-center gap-2">
                    <input
                      placeholder="Code eingeben"
                      className="w-full rounded-lg border border-white/20 bg-transparent px-3 py-2 text-sm text-white placeholder:text-white/60"
                    />
                    <button className="rounded-lg bg-white/10 px-3 py-2 text-sm">
                      +
                    </button>
                  </div>
                </div>
                <div className="mt-6 flex items-center justify-between text-lg font-semibold">
                  <span>Total</span>
                  <span>{total.toFixed(2)} EUR</span>
                </div>
                <Button className="mt-6 w-full">Proceed to checkout</Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
