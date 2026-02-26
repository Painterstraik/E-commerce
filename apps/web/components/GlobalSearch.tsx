"use client";

import Link from "next/link";
import { Search, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import type { Product } from "@acme/shared";
import { fetchProducts } from "@/lib/api";

type SearchItem = {
  title: string;
  subtitle: string;
  href: string;
  keywords: string;
};

const staticItems: SearchItem[] = [
  { title: "Startseite", subtitle: "Zur Übersicht", href: "/", keywords: "home startseite" },
  {
    title: "Produkte",
    subtitle: "Alle Produkte ansehen",
    href: "/products",
    keywords: "produkte shop katalog"
  },
  {
    title: "Desktop PCs",
    subtitle: "PC Systeme",
    href: "/products?category=systems",
    keywords: "desktop pcs systeme gaming office creator"
  },
  {
    title: "Reinigung",
    subtitle: "Zubehör & Reinigung",
    href: "/products?category=cleaning",
    keywords: "reinigung zubehör putzen dust druckluft"
  },
  {
    title: "Reinigungsservice",
    subtitle: "Privat & Business",
    href: "/reinigungsservice",
    keywords: "service reinigung business privat vor ort"
  },
  {
    title: "Über uns",
    subtitle: "Team & Kontaktformular",
    href: "/ueber-uns",
    keywords: "über uns kontakt team formular"
  },
  { title: "FAQ", subtitle: "Häufige Fragen", href: "/faq", keywords: "faq fragen hilfe" },
  {
    title: "Hilfe",
    subtitle: "Alle Anleitungen",
    href: "/guides",
    keywords: "hilfe guides anleitungen wissen tutorial"
  },
  { title: "Warenkorb", subtitle: "Dein Einkauf", href: "/cart", keywords: "cart warenkorb checkout" },
  { title: "Account", subtitle: "Login & Konto", href: "/account", keywords: "konto login account" },
  {
    title: "Guide: PC Pflege",
    subtitle: "Guide Artikel",
    href: "/guides/pc-pflege",
    keywords: "guide artikel pflege"
  },
  {
    title: "FAQ: Komponentenwahl",
    subtitle: "Guide Artikel",
    href: "/guides/komponentenwahl",
    keywords: "guide artikel komponenten gpu cpu"
  },
  {
    title: "Guide: Kabelmanagement",
    subtitle: "Guide Artikel",
    href: "/guides/kabelmanagement",
    keywords: "guide artikel kabelmanagement build"
  }
];

export function GlobalSearch() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [products, setProducts] = useState<Product[]>([]);
  const [animateIn, setAnimateIn] = useState(false);
  const [fromOffset, setFromOffset] = useState({ x: 0, y: 0 });
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open || products.length > 0) return;
    fetchProducts().then(setProducts).catch(() => setProducts([]));
  }, [open, products.length]);

  useEffect(() => {
    if (!open) return;
    setAnimateIn(false);
    const id = requestAnimationFrame(() => {
      const trigger = triggerRef.current;
      const panel = panelRef.current;
      if (trigger && panel) {
        const triggerRect = trigger.getBoundingClientRect();
        const panelRect = panel.getBoundingClientRect();
        const triggerCenterX = triggerRect.left + triggerRect.width / 2;
        const triggerCenterY = triggerRect.top + triggerRect.height / 2;
        const panelCenterX = panelRect.left + panelRect.width / 2;
        const panelCenterY = panelRect.top + panelRect.height / 2;
        setFromOffset({
          x: triggerCenterX - panelCenterX,
          y: triggerCenterY - panelCenterY
        });
      }
      requestAnimationFrame(() => {
        setAnimateIn(true);
      });
    });
    return () => cancelAnimationFrame(id);
  }, [open]);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen(true);
        return;
      }
      if (event.key === "Escape") {
        setOpen(false);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const productItems = useMemo<SearchItem[]>(
    () =>
      products.map((product) => ({
        title: product.name,
        subtitle: `Produkt • ${product.price.toFixed(2)} EUR`,
        href: `/products/${product.slug}`,
        keywords: `${product.name} ${product.description} ${product.category_id}`
      })),
    [products]
  );

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const all = [...staticItems, ...productItems];
    if (!needle) return all.slice(0, 9);
    return all
      .filter((item) =>
        `${item.title} ${item.subtitle} ${item.keywords}`.toLowerCase().includes(needle)
      )
      .slice(0, 12);
  }, [query, productItems]);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        className="flex h-11 w-11 items-center justify-center rounded-lg border border-black/10 bg-white/70 text-slate transition-colors duration-200 hover:bg-white/95"
        aria-label="Suche öffnen"
        title="Suche"
      >
        <Search size={18} />
      </button>

      {open && (
        <div className="fixed inset-0 z-[80]">
          <div
            className="absolute inset-0 bg-black/45 backdrop-blur-[2px] transition-opacity duration-500 ease-out"
            style={{ opacity: animateIn ? 1 : 0 }}
            onClick={() => setOpen(false)}
          />
          <div
            ref={panelRef}
            className="relative mx-auto mt-24 w-[min(92vw,760px)] will-change-transform transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              transform: animateIn
                ? "translate(0, 0) scale(1)"
                : `translate(${fromOffset.x}px, ${fromOffset.y}px) scale(0.22)`,
              opacity: animateIn ? 1 : 0
            }}
          >
            <div className="rounded-2xl border border-black/10 bg-white shadow-[0_24px_70px_rgba(2,6,23,0.45)]">
              <div className="flex items-center gap-2 border-b border-black/10 px-4 py-3">
                <Search size={18} className="text-muted" />
                <input
                  autoFocus
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Produkte, Guides oder Seiten suchen..."
                  className="w-full bg-transparent text-sm outline-none placeholder:text-muted"
                />
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="rounded-md p-1.5 text-muted transition hover:bg-mist"
                  aria-label="Suche schließen"
                >
                  <X size={16} />
                </button>
              </div>
              <div className="max-h-[62vh] overflow-y-auto p-2">
                {results.length > 0 ? (
                  <div className="grid gap-1">
                    {results.map((item) => (
                      <Link
                        key={`${item.href}-${item.title}`}
                        href={item.href}
                        onClick={() => {
                          setOpen(false);
                          setQuery("");
                        }}
                        className="rounded-xl px-3 py-2 transition-colors hover:bg-mist"
                      >
                        <p className="text-sm font-semibold text-ink">{item.title}</p>
                        <p className="text-xs text-muted">{item.subtitle}</p>
                      </Link>
                    ))}
                  </div>
                ) : (
                  <p className="px-3 py-6 text-sm text-muted">
                    Keine Treffer gefunden. Versuch ein anderes Stichwort.
                  </p>
                )}
              </div>
              <div className="border-t border-black/10 px-4 py-2 text-[11px] text-muted">
                Tipp: Mit <span className="font-semibold">Ctrl/Cmd + K</span> öffnen
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
