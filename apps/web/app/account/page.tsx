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
    <div className="container py-12">
      <h1 className="font-display text-3xl">Account</h1>
      {!userEmail ? (
        <div className="mt-6">
          <AuthForms onAuthed={loadUser} />
        </div>
      ) : (
        <div className="mt-6 grid gap-6">
          <div className="rounded-2xl border border-white/10 bg-bubble/80 p-6">
            <p className="text-sm text-muted">Eingeloggt als</p>
            <p className="font-display text-lg">{userEmail}</p>
            <Button className="mt-4" variant="outline" onClick={handleLogout}>
              Logout
            </Button>
          </div>
          <div className="rounded-2xl border border-white/10 bg-bubble/80 p-6">
            <h3 className="font-display text-lg">Bestellungen</h3>
            {orders.length === 0 ? (
              <p className="mt-2 text-sm text-muted">Noch keine Bestellungen.</p>
            ) : (
              <div className="mt-4 grid gap-2">
                {orders.map((order) => (
                  <div
                    key={order.id}
                    className="flex items-center justify-between rounded-lg border border-white/10 px-3 py-2 text-sm"
                  >
                    <span>{order.id.slice(0, 8)}</span>
                    <span>{order.status}</span>
                    <span>{order.total.toFixed(2)} EUR</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
