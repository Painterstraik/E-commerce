"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { AuthForms } from "@/components/AuthForms";
import { Button } from "@/components/ui/button";

type OrderRow = {
  id: string;
  status: string;
  total: number;
};

export default function AccountPage() {
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [orders, setOrders] = useState<OrderRow[]>([]);

  async function loadUser() {
    const { data } = await supabase.auth.getUser();
    setUserEmail(data.user?.email ?? null);
    if (data.user?.id) {
      const { data: sessionData } = await supabase.auth.getSession();
      const token = sessionData.session?.access_token;
      if (!token) return;
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"}/orders?user_id=${data.user.id}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      if (res.ok) {
        setOrders(await res.json());
      }
    }
  }

  useEffect(() => {
    loadUser();
  }, []);

  async function handleLogout() {
    await supabase.auth.signOut();
    setUserEmail(null);
  }

  return (
    <div className="bg-hero-radial">
      <div className="container py-12">
        <div className="grid gap-10 lg:grid-cols-[1fr,1.1fr]">
          <div className="space-y-4">
            <h1 className="font-display text-3xl">Account</h1>
            <p className="text-sm text-muted">
              Logge dich ein, um Bestellungen zu sehen, deinen Warenkorb zu
              speichern und Support schneller zu bekommen.
            </p>
            <div className="grid gap-3">
              {[
                "Schneller Checkout",
                "Bestellstatus live",
                "Support mit Verlauf"
              ].map((item) => (
                <div
                  key={item}
                  className="rounded-xl border border-black/10 bg-white p-4 text-sm shadow-soft"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
          {!userEmail ? (
            <div className="rounded-3xl border border-black/10 bg-white p-6 shadow-soft">
              <AuthForms onAuthed={loadUser} />
            </div>
          ) : (
            <div className="grid gap-6">
              <div className="rounded-2xl border border-black/10 bg-white p-6 shadow-soft">
                <p className="text-sm text-muted">Eingeloggt als</p>
                <p className="font-display text-lg">{userEmail}</p>
                <Button className="mt-4" variant="outline" onClick={handleLogout}>
                  Logout
                </Button>
              </div>
              <div className="rounded-2xl border border-black/10 bg-white p-6 shadow-soft">
                <h3 className="font-display text-lg">Bestellungen</h3>
                {orders.length === 0 ? (
                  <p className="mt-2 text-sm text-muted">
                    Noch keine Bestellungen.
                  </p>
                ) : (
                  <div className="mt-4 grid gap-2">
                    {orders.map((order) => (
                      <div
                        key={order.id}
                        className="flex items-center justify-between rounded-lg border border-black/10 px-3 py-2 text-sm"
                      >
                        <span>{order.id.slice(0, 8)}</span>
                        <span>{order.status}</span>
                        <span className="text-primary">
                          {order.total.toFixed(2)} EUR
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
