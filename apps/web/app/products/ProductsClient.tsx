"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import type { Category, Product } from "@acme/shared";
import { fetchCategories, fetchProducts } from "@/lib/api";
import { ProductCard } from "@/components/ProductCard";
import { useCart } from "@/lib/cart";

type SystemGroupId = "gaming" | "creator" | "office";
type ComponentGroupId =
  | "gpu"
  | "cpu"
  | "ram"
  | "ssd"
  | "mainboard"
  | "psu"
  | "cooling"
  | "case";

const EXCLUDED_PRODUCT_SLUGS = new Set([
  "vertex-gpu-680",
  "vertex-gpu-790",
  "nova-gpu-750",
  "nova-gpu-850",
  "coreburst-cpu-10x",
  "coreburst-cpu-12x",
  "coolwave-fan-kit",
  "orbit-gpu-920",
  "vector-gpu-650",
  "vector-gpu-660"
]);

const systemGroups: Array<{ id: SystemGroupId; title: string; keywords: string[] }> = [
  { id: "gaming", title: "Gaming PCs", keywords: ["gaming", "aurora", "fps"] },
  { id: "creator", title: "Creator PCs", keywords: ["creator", "studio", "render"] },
  { id: "office", title: "Office PCs", keywords: ["office", "silent", "business"] }
];

const componentGroups: Array<{ id: ComponentGroupId; title: string; keywords: string[] }> = [
  { id: "gpu", title: "Grafikkarten", keywords: ["gpu", "geforce", "radeon", "arc", "rtx"] },
  { id: "cpu", title: "Prozessoren", keywords: ["cpu", "ryzen", "core i", "intel core"] },
  { id: "ram", title: "RAM", keywords: ["ram", "ddr"] },
  { id: "ssd", title: "SSD", keywords: ["ssd", "nvme", "m.2", "m2"] },
  { id: "mainboard", title: "Mainboards", keywords: ["board", "mainboard"] },
  { id: "psu", title: "Netzteile", keywords: ["psu", "netzteil", "watt"] },
  { id: "cooling", title: "Kuehlung", keywords: ["cooler", "aio", "kuehler", "kuehlung", "fan"] },
  { id: "case", title: "Gehaeuse", keywords: ["case", "gehaeuse"] }
];

function classifySystemProduct(product: Product): SystemGroupId {
  const text = `${product.name} ${product.description}`.toLowerCase();
  if (systemGroups[1].keywords.some((keyword) => text.includes(keyword))) return "creator";
  if (systemGroups[2].keywords.some((keyword) => text.includes(keyword))) return "office";
  return "gaming";
}

function classifyComponentProduct(product: Product): ComponentGroupId {
  const name = product.name.toLowerCase();
  const description = product.description.toLowerCase();
  const text = `${name} ${description}`;
  const slug = product.slug.toLowerCase();

  // Explicit priority rules to avoid cross-matching (e.g. "CPU" inside board descriptions).
  if (slug.includes("case") || text.includes("gehäuse") || text.includes("gehaeuse")) {
    return "case";
  }
  if (
    slug.includes("gpu") ||
    name.includes(" gpu") ||
    name.includes("geforce") ||
    name.includes("radeon") ||
    name.includes("rtx")
  ) {
    return "gpu";
  }
  if (slug.includes("board") || text.includes("board") || text.includes("mainboard")) {
    return "mainboard";
  }
  if (slug.includes("psu") || text.includes("psu") || text.includes("netzteil")) {
    return "psu";
  }
  if (slug.includes("cooler") || slug.includes("aio") || text.includes("cooler") || text.includes("kühler") || text.includes("kuehler") || text.includes("kühlung") || text.includes("kuehlung")) {
    return "cooling";
  }
  if (slug.includes("ssd") || text.includes("ssd") || text.includes("nvme") || text.includes("m.2") || text.includes("m2")) {
    return "ssd";
  }
  if (slug.includes("ram") || text.includes(" ram") || text.includes("ddr")) {
    return "ram";
  }
  if (slug.includes("cpu") || text.includes("cpu") || text.includes("ryzen") || text.includes("intel core")) {
    return "cpu";
  }

  const direct = componentGroups.find((group) => group.keywords.some((keyword) => text.includes(keyword)));
  return direct?.id ?? "gpu";
}

export default function ProductsClient() {
  const searchParams = useSearchParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState<string>(searchParams.get("q") ?? "");
  const [filter, setFilter] = useState<string>(
    searchParams.get("category") ?? "all"
  );
  const [systemFilter, setSystemFilter] = useState<SystemGroupId | "all">(
    (searchParams.get("system") as SystemGroupId | null) ?? "all"
  );
  const [componentFilter, setComponentFilter] = useState<ComponentGroupId | "all">(
    (searchParams.get("component") as ComponentGroupId | null) ?? "all"
  );
  const { addItem } = useCart();

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    setError(null);

    Promise.all([fetchProducts(), fetchCategories()])
      .then(([productsData, categoriesData]) => {
        if (!mounted) return;
        setProducts(productsData);
        setCategories(categoriesData);
      })
      .catch(() => {
        if (!mounted) return;
        setError("Produkte konnten nicht geladen werden. Bitte später erneut versuchen.");
      })
      .finally(() => {
        if (!mounted) return;
        setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    setQuery(searchParams.get("q") ?? "");
    setFilter(searchParams.get("category") ?? "all");
    setSystemFilter((searchParams.get("system") as SystemGroupId | null) ?? "all");
    setComponentFilter((searchParams.get("component") as ComponentGroupId | null) ?? "all");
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
      if (EXCLUDED_PRODUCT_SLUGS.has(product.slug)) {
        return false;
      }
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

  const isComponentsFilter = useMemo(() => {
    if (filter === "components") return true;
    const selectedCategory = categories.find((category) => category.slug === filter || category.id === filter);
    return selectedCategory?.slug === "components";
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

  const componentsCategoryIds = useMemo(() => {
    const ids = new Set<string>(["components"]);
    categories
      .filter((category) => category.slug === "components")
      .forEach((category) => ids.add(category.id));
    return ids;
  }, [categories]);

  const groupedComponents = useMemo(() => {
    const buckets: Record<ComponentGroupId, Product[]> = {
      gpu: [],
      cpu: [],
      ram: [],
      ssd: [],
      mainboard: [],
      psu: [],
      cooling: [],
      case: []
    };
    filtered.forEach((product) => {
      if (!componentsCategoryIds.has(product.category_id)) return;
      buckets[classifyComponentProduct(product)].push(product);
    });
    return buckets;
  }, [filtered, componentsCategoryIds]);

  const hasAnyComponentResults = useMemo(
    () => componentGroups.some((group) => groupedComponents[group.id].length > 0),
    [groupedComponents]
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
                    if (cat.slug !== "components") {
                      setComponentFilter("all");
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
                {cat.slug === "components" && isComponentsFilter && (
                  <div className="mt-1 grid gap-1 pl-3 text-xs">
                    {componentGroups.map((group) => (
                      <button
                        key={group.id}
                        onClick={() => setComponentFilter(group.id)}
                        className={`rounded-md px-2 py-1 text-left ${
                          componentFilter === group.id ? "bg-mist text-ink" : "text-muted"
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
          {loading ? (
            <div className="rounded-2xl border border-black/10 bg-white p-6 text-sm text-muted shadow-soft">
              Produkte werden geladen...
            </div>
          ) : error ? (
            <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-sm text-red-700 shadow-soft">
              {error}
            </div>
          ) : filtered.length === 0 ? (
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
              ) : isComponentsFilter ? (
                <div className="grid gap-8">
                  <div className="rounded-2xl border border-black/10 bg-white p-4 text-sm text-muted shadow-soft">
                    Komponenten sind nach Unterkategorien gruppiert.
                  </div>
                  {!hasAnyComponentResults && (
                    <div className="rounded-2xl border border-black/10 bg-white p-6 text-sm text-muted shadow-soft">
                      Keine Komponenten gefunden. Bitte Filter oder Suche anpassen.
                    </div>
                  )}
                  {componentGroups.map((group) => {
                    if (componentFilter !== "all" && componentFilter !== group.id) return null;
                    const groupItems = groupedComponents[group.id];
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
