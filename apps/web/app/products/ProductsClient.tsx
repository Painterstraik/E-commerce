"use client";

import { useSearchParams } from "next/navigation";

export default function ProductsClient() {
  const searchParams = useSearchParams();
  const q = searchParams.get("q") ?? "";
  const category = searchParams.get("category") ?? "all";

  return (
    <div className="rounded-2xl border border-black/10 bg-white p-6 shadow-soft">
      <div className="text-sm text-muted">
        Filter: q="{q}" | category="{category}"
      </div>
      <div className="mt-4 text-sm text-muted">Produktliste folgt…</div>
    </div>
  );
}
