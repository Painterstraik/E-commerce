"use client";

import { useSearchParams } from "next/navigation";

export default function ProductsClient() {
  const searchParams = useSearchParams();

  const q = searchParams.get("q") ?? "";
  const category = searchParams.get("category") ?? "all";

  return (
    <div>
      <div className="mb-4 text-sm opacity-80">
        Filter: <b>{category}</b> | Suche: <b>{q || "—"}</b>
      </div>

      {/* Hier kommt dein echtes Listing/Filter UI rein */}
      <div className="grid gap-4">
        <div className="rounded-lg border p-4">Produktliste…</div>
      </div>
    </div>
  );
}
