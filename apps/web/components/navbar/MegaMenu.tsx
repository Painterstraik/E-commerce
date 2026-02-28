"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  defaultMegaMenuItem,
  megaMenuData,
  type MegaMenuItem
} from "@/components/navbar/megaMenuData";

type MegaMenuProps = {
  id?: string;
  open: boolean;
  onNavigate?: () => void;
  onOpen?: () => void;
  onClose?: () => void;
  onEscape?: () => void;
};

export function MegaMenu({
  id = "products-mega-menu",
  open,
  onNavigate,
  onOpen,
  onClose,
  onEscape
}: MegaMenuProps) {
  const [activeItem, setActiveItem] = useState<MegaMenuItem>(defaultMegaMenuItem);

  useEffect(() => {
    if (open) {
      setActiveItem(defaultMegaMenuItem);
    }
  }, [open]);

  return (
    <div
      id={id}
      role="menu"
      aria-hidden={!open}
      className={`fixed inset-x-0 top-20 z-[1000] hidden px-4 py-4 transition-transform duration-200 md:block ${
        open
          ? "pointer-events-none visible translate-y-0"
          : "pointer-events-none invisible translate-y-2"
      }`}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          onEscape?.();
        }
      }}
    >
      <div className="container pointer-events-auto" onMouseEnter={onOpen} onMouseLeave={onClose}>
        <div className="mega-menu-panel grid gap-8 rounded-3xl border border-black/10 bg-white p-8 shadow-[0_20px_40px_rgba(0,0,0,0.15)] md:grid-cols-[1.35fr,0.85fr]">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {megaMenuData.map((section) => (
              <section key={section.sectionTitle} aria-label={section.sectionTitle}>
                <p className="mega-menu-heading text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-500">
                  {section.sectionTitle}
                </p>
                <div className="mt-4 grid gap-1">
                  {section.items.map((item) => (
                    <Link
                      key={`${section.sectionTitle}-${item.label}`}
                      role="menuitem"
                      href={item.href}
                      onClick={onNavigate}
                      onMouseEnter={() => setActiveItem(item)}
                      onFocus={() => setActiveItem(item)}
                      className={`rounded-xl px-3 py-2 text-sm transition ${
                        activeItem.label === item.label
                          ? "mega-menu-link-active bg-slate-100 text-slate-900"
                          : "mega-menu-link text-slate-800 hover:bg-slate-100 hover:text-slate-900"
                      }`}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </section>
            ))}
          </div>
          <Link
            href={activeItem.href}
            onClick={onNavigate}
            className="group relative flex min-h-[320px] overflow-hidden rounded-2xl border border-slate-700 bg-slate-900"
            aria-label={`${activeItem.preview.title} ansehen`}
          >
            <Image
              src={activeItem.preview.imageSrc}
              alt={activeItem.preview.title}
              fill
              className="object-cover transition duration-300 group-hover:scale-105"
              sizes="(min-width: 1024px) 33vw, 100vw"
              priority={false}
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent" />
            <div className="relative mt-auto p-6">
              <p className="font-display text-2xl text-white">{activeItem.preview.title}</p>
              <p className="mt-2 text-sm text-white">{activeItem.preview.subtitle}</p>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}

type MegaMenuMobileProps = {
  open: boolean;
  onNavigate?: () => void;
};

export function MegaMenuMobile({ open, onNavigate }: MegaMenuMobileProps) {
  const [activeItem, setActiveItem] = useState<MegaMenuItem>(defaultMegaMenuItem);
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    [megaMenuData[0].sectionTitle]: true
  });

  useEffect(() => {
    if (open) {
      setActiveItem(defaultMegaMenuItem);
      setOpenSections({ [megaMenuData[0].sectionTitle]: true });
    }
  }, [open]);

  return (
    <div className="mega-menu-mobile-shell grid gap-3 rounded-xl bg-white px-3 py-4 text-slate-900">
      <div className="overflow-hidden rounded-xl border border-black/10 bg-slate-950">
        <div className="relative h-28 w-full">
          <Image
            src={activeItem.preview.imageSrc}
            alt={activeItem.preview.title}
            fill
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/40 to-transparent p-3">
            <p className="font-display text-lg">{activeItem.preview.title}</p>
            <p className="mt-1 text-xs text-white">{activeItem.preview.subtitle}</p>
          </div>
        </div>
      </div>
      {megaMenuData.map((section) => {
        const isOpen = Boolean(openSections[section.sectionTitle]);
        const sectionId = `mobile-mega-${section.sectionTitle
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")}`;
        return (
          <section key={section.sectionTitle} className="rounded-lg border border-black/10 bg-white">
            <button
              className="flex w-full items-center justify-between px-3 py-2 text-left text-xs font-semibold uppercase tracking-[0.16em] text-slate-600"
              onClick={() =>
                setOpenSections((prev) => ({
                  ...prev,
                  [section.sectionTitle]: !prev[section.sectionTitle]
                }))
              }
              aria-expanded={isOpen}
              aria-controls={sectionId}
            >
              {section.sectionTitle}
              <span aria-hidden>{isOpen ? "−" : "+"}</span>
            </button>
            {isOpen && (
              <div id={sectionId} className="grid gap-1 px-2 pb-2">
                {section.items.map((item) => (
                  <Link
                    key={`${section.sectionTitle}-${item.label}`}
                    href={item.href}
                    onClick={onNavigate}
                    onFocus={() => setActiveItem(item)}
                    className="rounded-md px-2 py-2 text-sm text-slate-800 hover:bg-slate-100"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
          </section>
        );
      })}
    </div>
  );
}
