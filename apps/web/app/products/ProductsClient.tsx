"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import type { Category, Product } from "@acme/shared";
import { fetchCategories, fetchProducts } from "@/lib/api";
import { ProductCard } from "@/components/ProductCard";
import { useCart } from "@/lib/cart";

type SystemGroupId = "gaming" | "creator" | "office";

const systemGroups: Array<{ id: SystemGroupId; title: string; keywords: string[] }> = [
  { id: "gaming", title: "Gaming PCs", keywords: ["gaming", "aurora", "fps"] },
  { id: "creator", title: "Creator PCs", keywords: ["creator", "studio", "render"] },
  { id: "office", title: "Office PCs", keywords: ["office", "silent", "business"] }
];

function classifySystemProduct(product: Product): SystemGroupId {
  const text = `${product.name} ${product.description}`.toLowerCase();
  if (systemGroups[1].keywords.some((keyword) => text.includes(keyword))) return "creator";
  if (systemGroups[2].keywords.some((keyword) => text.includes(keyword))) return "office";
  return "gaming";
}

export default function ProductsClient() {
  const searchParams = useSearchParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [query, setQuery] = useState<string>(searchParams.get("q") ?? "");
  const [filter, setFilter] = useState<string>(
    searchParams.get("category") ?? "all"
  );
  const [systemFilter, setSystemFilter] = useState<SystemGroupId | "all">(
    (searchParams.get("system") as SystemGroupId | null) ?? "all"
  );
  const { addItem } = useCart();

  useEffect(() => {
    fetchProducts().then(setProducts);
    fetchCategories().then(setCategories);
  }, []);

  useEffect(() => {
    setQuery(searchParams.get("q") ?? "");
    setFilter(searchParams.get("category") ?? "all");
    setSystemFilter((searchParams.get("system") as SystemGroupId | null) ?? "all");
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

  const systemsCategoryIds = useMemo(() => {
    const ids = new Set<string>(["systems"]);
    categories
      .filter((category) => category.slug === "systems")
      .forEach((category) => ids.add(category.id));
    return ids;
  }, [categories]);

  const isSystemsFilter = useMemo(() => {
    if (filter === "systems") return true;
    const selectedCategory = categories.find((category) => category.slug === filter || category.id === filter);
    return selectedCategory?.slug === "systems";
  }, [filter, categories]);

  const groupedSystems = useMemo(() => {
    const buckets: Record<SystemGroupId, Product[]> = {
      gaming: [],
      creator: [],
      office: []
    };
    filtered.forEach((product) => {
      if (!systemsCategoryIds.has(product.category_id)) return;
      buckets[classifySystemProduct(product)].push(product);
    });
    return buckets;
  }, [filtered, systemsCategoryIds]);

  const hasAnySystemResults = useMemo(
    () => systemGroups.some((group) => groupedSystems[group.id].length > 0),
    [groupedSystems]
  );

  return (
    <div>
      <div className="mt-8 grid gap-6 lg:grid-cols-[240px,1fr]">
        <aside className="rounded-2xl border border-black/10 bg-white p-5 shadow-soft">
          <h3 className="font-display text-lg">Kategorien</h3>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Produkt suchen"
            className="mt-4 w-full rounded-lg border border-black/10 bg-white px-3 py-2 text-sm"
          />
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
              <div key={cat.id}>
                <button
                  onClick={() => {
                    setFilter(cat.slug);
                    if (cat.slug !== "systems") {
                      setSystemFilter("all");
                    }
                  }}
                  className={`w-full rounded-lg px-3 py-2 text-left ${
                    filter === cat.slug ? "bg-mist text-ink" : "text-muted"
                  }`}
                >
                  {cat.name}
                </button>
                {cat.slug === "systems" && isSystemsFilter && (
                  <div className="mt-1 grid gap-1 pl-3 text-xs">
                    {systemGroups.map((group) => (
                      <button
                        key={group.id}
                        onClick={() => setSystemFilter(group.id)}
                        className={`rounded-md px-2 py-1 text-left ${
                          systemFilter === group.id ? "bg-mist text-ink" : "text-muted"
                        }`}
                      >
                        {group.title}
                      </button>
                    ))}
                  </div>
                )}
              </div>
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
            <>
              {isSystemsFilter ? (
                <div className="grid gap-8">
                  <div className="rounded-2xl border border-black/10 bg-white p-4 text-sm text-muted shadow-soft">
                    Alle Konfigurationen sind sichtbar und nach Gruppen wie im Dropdown unterteilt.
                  </div>
                  {!hasAnySystemResults && (
                    <div className="rounded-2xl border border-black/10 bg-white p-6 text-sm text-muted shadow-soft">
                      Keine PC-Systeme gefunden. Bitte Filter oder Suche anpassen.
                    </div>
                  )}
                  {systemGroups.map((group) => {
                    if (systemFilter !== "all" && systemFilter !== group.id) return null;
                    const groupItems = groupedSystems[group.id];
                    if (!groupItems.length) return null;
                    return (
                      <div key={group.id}>
                        <h3 className="font-display text-2xl">{group.title}</h3>
                        <div className="mt-4 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                          {groupItems.map((product) => (
                            <ProductCard
                              key={product.id}
                              product={product}
                              onAdd={addItem}
                            />
                          ))}
                        </div>
                      </div>
                    );
                  })}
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
            </>
          )}
        </section>
      </div>
    </div>
  );
}
