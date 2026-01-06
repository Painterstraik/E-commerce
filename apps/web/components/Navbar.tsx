"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useMemo, useState } from "react";
import { ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/lib/cart";

const navItems = [
  { label: "Editions", href: "/products?category=systems" },
  { label: "Desktop PCs", href: "/products?category=systems" },
  { label: "Reinigung", href: "/products?category=cleaning" }
];

const megaLinks = [
  {
    title: "PC Systeme",
    imageLabel: "Gaming PCs",
    imageUrl:
      "https://images.unsplash.com/photo-1527430253228-e93688616381?auto=format&fit=crop&w=400&q=80",
    items: [
      { label: "Gaming PCs", href: "/products?category=systems" },
      { label: "Creator PCs", href: "/products?category=systems" },
      { label: "Office PCs", href: "/products?category=systems" }
    ]
  },
  {
    title: "Komponenten",
    imageLabel: "GPUs",
    imageUrl:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=400&q=80",
    items: [
      { label: "GPUs", href: "/products?category=components" },
      { label: "CPUs", href: "/products?category=components" },
      { label: "RAM", href: "/products?category=components" }
    ]
  },
  {
    title: "Reinigung",
    imageLabel: "Reinigung",
    imageUrl:
      "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=400&q=80",
    items: [
      { label: "Druckluft", href: "/products?category=cleaning" },
      { label: "Isopropanol", href: "/products?category=cleaning" },
      { label: "Pinsel & Tuecher", href: "/products?category=cleaning" }
    ]
  }
];

const megaCards = [
  {
    label: "PC Systeme",
    href: "/products?category=systems",
    imageUrl:
      "https://images.unsplash.com/photo-1527430253228-e93688616381?auto=format&fit=crop&w=500&q=80"
  },
  {
    label: "Komponenten",
    href: "/products?category=components",
    imageUrl:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=500&q=80"
  },
  {
    label: "Reinigung",
    href: "/products?category=cleaning",
    imageUrl:
      "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=500&q=80"
  }
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const { items } = useCart();
  const cartCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  return (
    <header className="border-b border-black/10 bg-white">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="font-display text-lg tracking-wide text-ink">
          Bubble PC Shop
        </Link>
        <nav className="relative hidden items-center gap-6 text-sm font-semibold uppercase text-slate md:flex">
          <div className="relative">
            <button
              className={`flex items-center gap-2 hover:text-primary ${
                pathname === "/products" ? "text-primary" : "text-slate"
              }`}
              onClick={() => setMegaOpen((prev) => !prev)}
              aria-expanded={megaOpen}
              type="button"
            >
              Produkte
              <span className="text-xs">v</span>
            </button>
            {megaOpen && (
              <div className="absolute left-0 top-10 z-20 w-[860px] rounded-2xl border border-black/10 bg-white p-5 shadow-soft">
                <div className="grid gap-6 md:grid-cols-[1fr,1fr,1fr,1.2fr]">
                  {megaLinks.map((group) => (
                    <div key={group.title}>
                      <p className="text-xs font-semibold uppercase text-muted">
                        {group.title}
                      </p>
                      <div className="mt-3 grid gap-2 text-sm font-medium">
                        {group.items.map((item) => (
                          <Link
                            key={item.label}
                            href={item.href}
                            className="rounded-lg px-2 py-1 text-slate hover:bg-mist"
                            onClick={() => setMegaOpen(false)}
                          >
                            {item.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  ))}
                  <div className="grid gap-3">
                    {megaCards.map((card) => (
                      <Link
                        key={card.label}
                        href={card.href}
                        className="rounded-xl border border-black/10 bg-mist p-3 hover:shadow-soft"
                        onClick={() => setMegaOpen(false)}
                      >
                        <div
                          className="h-20 w-full rounded-lg bg-cover bg-center"
                          style={{ backgroundImage: `url(${card.imageUrl})` }}
                        />
                        <p className="mt-2 text-xs font-semibold uppercase text-slate">
                          {card.label}
                        </p>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={`hover:text-primary ${
                pathname === "/products" && item.href.startsWith("/products")
                  ? "text-primary"
                  : "text-slate"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Button variant="outline" asChild>
            <Link href="/account">Login</Link>
          </Button>
          <Button asChild>
            <Link href="/cart" className="relative flex items-center gap-2">
              <ShoppingCart size={18} />
              <span className="sr-only">Warenkorb</span>
              {cartCount > 0 && (
                <span className="absolute -right-2 -top-2 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-primary px-1 text-[10px] text-white">
                  {cartCount}
                </span>
              )}
            </Link>
          </Button>
          <button
            className="rounded-lg border border-black/10 px-3 py-2 text-xs uppercase text-slate md:hidden"
            onClick={() => setOpen((prev) => !prev)}
            aria-expanded={open}
          >
            Menu
          </button>
        </div>
      </div>
      {open && (
        <div className="border-t border-black/10 bg-white md:hidden">
          <div className="container grid gap-2 py-4 text-sm font-semibold uppercase text-slate">
            <button
              className="flex items-center justify-between rounded-lg px-3 py-2 text-left hover:bg-mist"
              onClick={() => setMegaOpen((prev) => !prev)}
            >
              Produkte
              <span className="text-xs">v</span>
            </button>
            {megaOpen && (
              <div className="grid gap-3 rounded-lg bg-mist p-3 text-xs">
                {megaLinks.map((group) => (
                  <div key={group.title}>
                    <p className="font-semibold uppercase text-muted">
                      {group.title}
                    </p>
                    <div className="mt-2 grid gap-1">
                      {group.items.map((item) => (
                        <Link
                          key={item.label}
                          href={item.href}
                          onClick={() => setOpen(false)}
                          className="rounded-md px-2 py-1 text-slate"
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="rounded-lg px-3 py-2 hover:bg-mist"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
