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
    <div className="container py-12">
      <h1 className="font-display text-3xl">Warenkorb</h1>
      {items.length === 0 ? (
        <p className="mt-4 text-sm text-muted">Dein Warenkorb ist leer.</p>
      ) : (
        <div className="mt-6 grid gap-4">
          {items.map((item) => (
            <div
              key={item.product.id}
              className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-bubble/80 p-4 md:flex-row md:items-center md:justify-between"
            >
              <div className="flex items-center gap-4">
                <div
                  className="h-16 w-24 rounded-lg bg-cover bg-center"
                  style={
                    item.product.image_url
                      ? { backgroundImage: `url(${item.product.image_url})` }
                      : undefined
                  }
                />
                <div>
                  <h3 className="font-display text-lg">{item.product.name}</h3>
                  <p className="text-xs text-muted">
                    {item.product.description}
                  </p>
                  <p className="mt-1 text-xs text-muted">
                    Lieferung voraussichtlich: {getDeliveryDate(item.product.id)}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <input
                  type="number"
                  min={1}
                  value={item.quantity}
                  onChange={(event) =>
                    updateQty(item.product.id, Number(event.target.value))
                  }
                  className="w-20 rounded-lg border border-white/10 bg-transparent px-2 py-1 text-sm"
                />
                <p className="text-sm text-accent">
                  {(item.product.price * item.quantity).toFixed(2)} EUR
                </p>
                <Button variant="ghost" onClick={() => removeItem(item.product.id)}>
                  Entfernen
                </Button>
              </div>
            </div>
          ))}
          <div className="flex items-center justify-between">
            <p className="text-lg">Gesamt: {total.toFixed(2)} EUR</p>
            <Button asChild>
              <Link href="/checkout">Zur Kasse</Link>
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
