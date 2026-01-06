"use client";

import Link from "next/link";

const menuSections = [
  {
    title: "PC Systeme",
    items: [
      {
        label: "Gaming PCs",
        href: "/products?category=systems",
        imageUrl:
          "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=160&q=80"
      },
      {
        label: "Creator PCs",
        href: "/products?category=systems",
        imageUrl:
          "https://images.unsplash.com/photo-1527430253228-e93688616381?auto=format&fit=crop&w=160&q=80"
      },
      {
        label: "Office PCs",
        href: "/products?category=systems",
        imageUrl:
          "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=160&q=80"
      }
    ]
  },
  {
    title: "Komponenten",
    items: [
      {
        label: "GPUs",
        href: "/products?category=components",
        imageUrl:
          "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=160&q=80"
      },
      {
        label: "CPUs",
        href: "/products?category=components",
        imageUrl:
          "https://images.unsplash.com/photo-1517059224940-d4af9eec41b7?auto=format&fit=crop&w=160&q=80"
      },
      {
        label: "RAM",
        href: "/products?category=components",
        imageUrl:
          "https://images.unsplash.com/photo-1540829016269-e05670b5f6c1?auto=format&fit=crop&w=160&q=80"
      }
    ]
  },
  {
    title: "Reinigung",
    items: [
      {
        label: "Druckluft",
        href: "/products?category=cleaning",
        imageUrl:
          "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=160&q=80"
      },
      {
        label: "Isopropanol",
        href: "/products?category=cleaning",
        imageUrl:
          "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=160&q=80"
      },
      {
        label: "Pinsel & Tuecher",
        href: "/products?category=cleaning",
        imageUrl:
          "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=160&q=80"
      }
    ]
  }
];

const visualCards = [
  {
    title: "PC Systeme",
    href: "/products?category=systems",
    imageUrl:
      "https://images.unsplash.com/photo-1527430253228-e93688616381?auto=format&fit=crop&w=600&q=80"
  },
  {
    title: "Komponenten",
    href: "/products?category=components",
    imageUrl:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=600&q=80"
  },
  {
    title: "Reinigung",
    href: "/products?category=cleaning",
    imageUrl:
      "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=600&q=80"
  }
];

type ProductsMegaMenuProps = {
  open: boolean;
  onNavigate?: () => void;
  onOpen?: () => void;
  onClose?: () => void;
};

export function ProductsMegaMenu({
  open,
  onNavigate,
  onOpen,
  onClose
}: ProductsMegaMenuProps) {
  return (
    <div
      className={`absolute left-1/2 top-full z-20 mt-4 w-[1100px] -translate-x-1/2 rounded-3xl border border-black/10 bg-white p-6 shadow-soft transition-all duration-200 ${
        open
          ? "visible translate-y-0 opacity-100"
          : "invisible translate-y-2 opacity-0 pointer-events-none"
      }`}
      onMouseEnter={onOpen}
      onMouseLeave={onClose}
    >
      <div className="grid gap-8 md:grid-cols-[0.9fr,1.15fr]">
        <div className="rounded-3xl border border-black/10 bg-mist p-4">
          <div className="grid gap-6 text-sm font-medium text-slate">
            {menuSections.map((section) => (
              <div key={section.title}>
                <p className="text-xs font-semibold uppercase tracking-widest text-muted">
                  {section.title}
                </p>
                <div className="mt-3 grid gap-2">
                  {section.items.map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      onClick={onNavigate}
                      className="flex items-center gap-3 rounded-xl px-3 py-2 transition hover:bg-white hover:text-primary"
                    >
                      <div
                        className="h-10 w-12 rounded-lg bg-cover bg-center"
                        style={{ backgroundImage: `url(${item.imageUrl})` }}
                      />
                      <span>{item.label}</span>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="grid gap-4">
          {visualCards.map((card) => (
            <Link
              key={card.title}
              href={card.href}
              onClick={onNavigate}
              className="rounded-2xl border border-black/10 bg-mist p-3 shadow-sm transition hover:shadow-md"
            >
              <div
                className="h-24 w-full rounded-xl bg-cover bg-center"
                style={{ backgroundImage: `url(${card.imageUrl})` }}
              />
              <p className="mt-3 text-xs font-semibold uppercase tracking-widest text-slate">
                {card.title}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
