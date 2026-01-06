"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/lib/supabaseClient";

export function AuthForms({ onAuthed }: { onAuthed?: () => void }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  async function handleAuth(mode: "signIn" | "signUp") {
    setLoading(true);
    setMessage(null);
    const action =
      mode === "signIn"
        ? supabase.auth.signInWithPassword
        : supabase.auth.signUp;
    const { error } = await action({ email, password });
    if (error) {
      setMessage(error.message);
    } else {
      setMessage("Erfolg. Bitte Email bestaetigen falls noetig.");
      onAuthed?.();
    }
    setLoading(false);
  }

  return (
    <div className="rounded-2xl border border-white/10 bg-bubble/80 p-6">
      <h3 className="font-display text-lg">Login oder Registrieren</h3>
      <div className="mt-4 grid gap-3">
        <input
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="Email"
          className="rounded-lg border border-white/10 bg-transparent px-3 py-2 text-sm"
        />
        <input
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          placeholder="Passwort"
          type="password"
          className="rounded-lg border border-white/10 bg-transparent px-3 py-2 text-sm"
        />
        {message && <p className="text-xs text-muted">{message}</p>}
        <div className="flex gap-2">
          <Button
            disabled={loading}
            onClick={() => handleAuth("signIn")}
          >
            Login
          </Button>
          <Button
            disabled={loading}
            variant="outline"
            onClick={() => handleAuth("signUp")}
          >
            Registrieren
          </Button>
        </div>
      </div>
    </div>
  );
}
