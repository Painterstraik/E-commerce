"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";

const navItems = [
  { label: "Editions", href: "/products?category=systems" },
  { label: "Desktop PCs", href: "/products?category=systems" },
  { label: "Reinigung", href: "/products?category=cleaning" }
];

const megaLinks = [
  {
    title: "PC Systeme",
    items: [
      { label: "Gaming PCs", href: "/products?category=systems" },
      { label: "Creator PCs", href: "/products?category=systems" },
      { label: "Office PCs", href: "/products?category=systems" }
    ]
  },
  {
    title: "Komponenten",
    items: [
      { label: "GPUs", href: "/products?category=components" },
      { label: "CPUs", href: "/products?category=components" },
      { label: "RAM", href: "/products?category=components" }
    ]
  },
  {
    title: "Reinigung",
    items: [
      { label: "Druckluft", href: "/products?category=cleaning" },
      { label: "Isopropanol", href: "/products?category=cleaning" },
      { label: "Pinsel & Tücher", href: "/products?category=cleaning" }
    ]
  }
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);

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
              <span className="text-xs">▾</span>
            </button>
            {megaOpen && (
              <div className="absolute left-0 top-10 z-20 w-[720px] rounded-2xl border border-black/10 bg-white p-5 shadow-soft">
                <div className="grid gap-6 md:grid-cols-[1fr,1fr,1fr,1.1fr]">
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
                    <div className="rounded-xl border border-black/10 bg-mist p-3">
                      <div
                        className="h-20 w-full rounded-lg bg-cover bg-center"
                        style={{
                          backgroundImage:
                            "url(https://images.unsplash.com/photo-1527430253228-e93688616381?auto=format&fit=crop&w=400&q=80)"
                        }}
                      />
                      <p className="mt-2 text-xs font-semibold uppercase text-slate">
                        Gaming PCs
                      </p>
                    </div>
                    <div className="rounded-xl border border-black/10 bg-mist p-3">
                      <div
                        className="h-20 w-full rounded-lg bg-cover bg-center"
                        style={{
                          backgroundImage:
                            "url(https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=400&q=80)"
                        }}
                      />
                      <p className="mt-2 text-xs font-semibold uppercase text-slate">
                        Reinigung
                      </p>
                    </div>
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
            <Link href="/cart">Warenkorb</Link>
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
              <span className="text-xs">▾</span>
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
