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
    <div className="container py-12">
      <h1 className="font-display text-3xl">Checkout</h1>
      <p className="mt-2 text-sm text-muted">
        Gesamt: {total.toFixed(2)} EUR
      </p>
      <Button className="mt-6" onClick={handleOrder}>
        Bestellung abschliessen
      </Button>
      {status && <p className="mt-4 text-sm text-muted">{status}</p>}
    </div>
  );
}
