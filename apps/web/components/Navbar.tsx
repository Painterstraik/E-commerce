"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/lib/cart";
import { MegaMenu, MegaMenuMobile } from "@/components/navbar/MegaMenu";
import { ThemeToggle } from "@/components/ThemeToggle";
import { GlobalSearch } from "@/components/GlobalSearch";

const navItems = [
  { label: "Reinigung", href: "/reinigungsservice" },
  { label: "Hilfe", href: "/guides" },
  { label: "Über uns", href: "/ueber-uns" }
];

export function Navbar() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [open, setOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const { items } = useCart();
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const megaWrapperRef = useRef<HTMLDivElement | null>(null);
  const cartCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );
  const activeCategory = searchParams.get("category");
  const isProductsActive = pathname === "/products";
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
  const closeMegaImmediate = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
    setMegaOpen(false);
  };

  useEffect(() => {
    return () => {
      if (closeTimer.current) {
        clearTimeout(closeTimer.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!megaOpen) {
      return;
    }
    const onPointerDown = (event: MouseEvent | TouchEvent) => {
      const target = event.target as Node | null;
      if (!target) {
        return;
      }
      if (megaWrapperRef.current?.contains(target)) {
        return;
      }
      closeMegaImmediate();
    };
    const onEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeMegaImmediate();
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("touchstart", onPointerDown);
    document.addEventListener("keydown", onEscape);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("touchstart", onPointerDown);
      document.removeEventListener("keydown", onEscape);
    };
  }, [megaOpen]);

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
              ref={megaWrapperRef}
              onMouseEnter={openMega}
              onMouseLeave={closeMega}
            >
              <Link
                href="/products"
                className={`flex items-center gap-2 rounded-md px-3 py-2 transition-transform transition-colors duration-200 hover:scale-105 ${
                  isProductsActive
                    ? "bg-primary/10 text-primary"
                    : "text-slate hover:bg-primary/5 hover:text-primary"
                }`}
                onClick={closeMegaImmediate}
                onFocus={openMega}
                aria-haspopup="menu"
                aria-expanded={megaOpen}
                aria-controls="products-mega-menu"
              >
                Produkte
              </Link>
              <MegaMenu
                id="products-mega-menu"
                open={megaOpen}
                onNavigate={closeMegaImmediate}
                onOpen={openMega}
                onClose={closeMega}
                onEscape={closeMegaImmediate}
              />
            </div>
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className={`rounded-md px-3 py-2 transition-transform transition-colors duration-200 hover:scale-105 ${
                  (item.href.includes("category=") &&
                    pathname === "/products" &&
                    activeCategory === item.href.split("category=")[1]) ||
                  pathname === item.href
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
                onClick={() => setMegaOpen((prev) => !prev)}
                aria-expanded={megaOpen}
                aria-controls="mobile-products-mega-menu"
              >
                Produkte
              </button>
              {megaOpen && (
                <div id="mobile-products-mega-menu">
                  <MegaMenuMobile
                    open={megaOpen}
                    onNavigate={() => {
                      setOpen(false);
                      closeMegaImmediate();
                    }}
                  />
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
