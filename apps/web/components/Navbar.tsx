"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useMemo, useRef, useState } from "react";
import { ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/lib/cart";
import { ProductsMegaMenu } from "@/components/navbar/ProductsMegaMenu";
import { ThemeToggle } from "@/components/ThemeToggle";
import { GlobalSearch } from "@/components/GlobalSearch";

const navItems = [
  { label: "Editions", href: "/products?category=systems" },
  { label: "Desktop PCs", href: "/products?category=systems" },
  { label: "Reinigung", href: "/products?category=cleaning" }
];

export function Navbar() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [open, setOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const { items } = useCart();
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const cartCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );
  const activeCategory = searchParams.get("category");
  const openMega = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
    setMegaOpen(true);
  };
  const closeMega = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
    }
    closeTimer.current = setTimeout(() => {
      setMegaOpen(false);
    }, 120);
  };

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-black/10 bg-white/55 backdrop-blur-md">
        <ThemeToggle className="absolute right-3 top-1/2 z-[60] -translate-y-1/2 md:right-4" />
        <div className="container grid h-20 grid-cols-[1fr_auto_1fr] items-center pr-16 md:pr-20">
          <Link href="/" className="inline-flex items-center" aria-label="Plug & Scrub">
            <Image
              src="/plug-scrub-logo.png"
              alt="Plug & Scrub"
              width={988}
              height={474}
              className="nav-logo-glow h-12 w-auto md:h-14"
              priority
            />
          </Link>
          <nav className="relative hidden items-center justify-center gap-3 text-[14px] font-bold uppercase tracking-wide text-slate md:flex">
            <div
              className="relative"
              onMouseEnter={openMega}
              onMouseLeave={closeMega}
            >
              <Link
                href="/products"
                className={`flex items-center gap-2 rounded-md px-3 py-2 transition-transform transition-colors duration-200 hover:scale-105 ${
                  pathname === "/products"
                    ? "bg-primary/10 text-primary"
                    : "text-slate hover:bg-primary/5 hover:text-primary"
                }`}
                onClick={() => setMegaOpen(false)}
              >
                Produkte
                <span className="text-xs">v</span>
              </Link>
              <ProductsMegaMenu
                open={megaOpen}
                onNavigate={() => setMegaOpen(false)}
                onOpen={openMega}
                onClose={closeMega}
              />
            </div>
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className={`rounded-md px-3 py-2 transition-transform transition-colors duration-200 hover:scale-105 ${
                  pathname === "/products" &&
                  activeCategory === item.href.split("category=")[1]
                    ? "bg-primary/10 text-primary"
                    : "text-slate hover:bg-primary/5 hover:text-primary"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center justify-end gap-3">
            <GlobalSearch />
            <Button variant="outline" className="h-11 px-5 text-sm" asChild>
              <Link href="/account">Login</Link>
            </Button>
            <Button className="h-11 px-5 text-sm" asChild>
              <Link href="/cart" className="relative flex items-center gap-2">
                <ShoppingCart size={18} />
                <span className="sr-only">Warenkorb</span>
                {cartCount > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-5 min-w-[20px] items-center justify-center rounded-full border border-red-700 bg-red-600 px-1 text-[10px] font-bold text-white shadow-md">
                    {cartCount}
                  </span>
                )}
              </Link>
            </Button>
            <button
              className="flex h-11 items-center justify-center rounded-lg border border-black/10 px-4 text-xs uppercase text-slate md:hidden"
              onClick={() => setOpen((prev) => !prev)}
              aria-expanded={open}
            >
              Menu
            </button>
          </div>
        </div>
        {open && (
          <div className="border-t border-black/10 bg-white/90 backdrop-blur-md md:hidden">
            <div className="container grid gap-2 py-4 text-sm font-semibold uppercase text-slate">
              <button
                className="flex items-center justify-between rounded-lg px-3 py-2 text-left hover:bg-mist"
                onClick={() => setMobileProductsOpen((prev) => !prev)}
              >
                Produkte
                <span className="text-xs">v</span>
              </button>
              {mobileProductsOpen && (
                <div className="grid gap-3 rounded-lg bg-mist p-3 text-xs">
                  {[
                    {
                      title: "PC Systeme",
                      items: [
                        { label: "Gaming PCs", href: "/products?category=systems" },
                        {
                          label: "Creator PCs",
                          href: "/products?category=systems"
                        },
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
                        {
                          label: "Isopropanol",
                          href: "/products?category=cleaning"
                        },
                        {
                          label: "Pinsel & Tücher",
                          href: "/products?category=cleaning"
                        }
                      ]
                    }
                  ].map((group) => (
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
      <div className="h-20" />
    </>
  );
}
