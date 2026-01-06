"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import type { Category, Product } from "@acme/shared";
import { fetchCategories, fetchProducts } from "@/lib/api";
import { ProductCard } from "@/components/ProductCard";
import { useCart } from "@/lib/cart";

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [query, setQuery] = useState("");
  const searchParams = useSearchParams();
  const [filter, setFilter] = useState<string>(
    searchParams.get("category") ?? "all"
  );
  const { addItem } = useCart();

  useEffect(() => {
    fetchProducts().then(setProducts);
    fetchCategories().then(setCategories);
  }, []);

  useEffect(() => {
    const next = searchParams.get("category") ?? "all";
    setFilter(next);
  }, [searchParams]);

  const categoryMap = useMemo(() => {
    const map = new Map<string, string>();
    categories.forEach((cat) => map.set(cat.slug, cat.id));
    return map;
  }, [categories]);

  const filtered = useMemo(() => {
    const categoryId = categoryMap.get(filter);
    const filterUnknown =
      filter !== "all" &&
      !categoryId &&
      !products.some((product) => product.category_id === filter);
    return products.filter((product) => {
      const matchesQuery = product.name
        .toLowerCase()
        .includes(query.toLowerCase());
      const matchesFilter =
        filter === "all" ||
        filterUnknown ||
        product.category_id === categoryId ||
        product.category_id === filter;
      return matchesQuery && matchesFilter;
    });
  }, [products, query, filter, categoryMap]);

  return (
    <div className="container py-12">
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="font-display text-3xl">Produkte</h1>
          <p className="text-sm text-muted">
            Komponenten, Builds und Reinigungsutensilien im Shop-Design.
          </p>
        </div>
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Produkt suchen"
          className="w-full max-w-sm rounded-lg border border-black/10 bg-white px-3 py-2 text-sm"
        />
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[240px,1fr]">
        <aside className="rounded-2xl border border-black/10 bg-white p-5 shadow-soft">
          <h3 className="font-display text-lg">Kategorien</h3>
          <div className="mt-4 grid gap-2 text-sm">
            <button
              onClick={() => setFilter("all")}
              className={`rounded-lg px-3 py-2 text-left ${
                filter === "all" ? "bg-mist text-ink" : "text-muted"
              }`}
            >
              Alle Produkte
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setFilter(cat.slug)}
                className={`rounded-lg px-3 py-2 text-left ${
                  filter === cat.slug ? "bg-mist text-ink" : "text-muted"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
          <div className="mt-6 rounded-xl border border-black/10 bg-mist p-4 text-xs text-muted">
            Tipp: Filtere nach Reinigung, um alle Putzmittel zu sehen.
          </div>
        </aside>

        <section>
          {filtered.length === 0 ? (
            <div className="rounded-2xl border border-black/10 bg-white p-6 text-sm text-muted shadow-soft">
              Keine Produkte gefunden. Versuche einen anderen Filter oder suche erneut.
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {filtered.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAdd={addItem}
                />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
