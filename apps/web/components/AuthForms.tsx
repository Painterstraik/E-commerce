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
    try {
      setLoading(true);
      setMessage(null);

      const { error } =
        mode === "signIn"
          ? await supabase.auth.signInWithPassword({ email, password })
          : await supabase.auth.signUp({ email, password });

      if (error) {
        setMessage(error.message);
      } else {
        setMessage("Erfolg. Bitte Email bestätigen falls nötig.");
        onAuthed?.();
      }
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Authentifizierung fehlgeschlagen.";
      setMessage(message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <h3 className="font-display text-lg">Login oder Registrieren</h3>
      <p className="mt-1 text-sm text-muted">
        Nutze deine Email, um dich anzumelden oder neu zu registrieren.
      </p>
      <div className="mt-4 grid gap-3">
        <input
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="Email"
          className="rounded-lg border border-black/10 bg-white px-3 py-2 text-sm"
        />
        <input
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          placeholder="Passwort"
          type="password"
          className="rounded-lg border border-black/10 bg-white px-3 py-2 text-sm"
        />
        {message && <p className="text-xs text-muted">{message}</p>}
        <div className="flex gap-2">
          <Button disabled={loading} onClick={() => handleAuth("signIn")}>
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
