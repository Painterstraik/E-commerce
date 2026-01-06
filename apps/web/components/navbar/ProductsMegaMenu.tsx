"use client";

import Link from "next/link";

const menuColumns = [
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
      { label: "Pinsel & Tuecher", href: "/products?category=cleaning" }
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

export function ProductsMegaMenu() {
  return (
    <div className="invisible absolute left-1/2 top-full z-20 mt-4 w-[1100px] -translate-x-1/2 translate-y-2 rounded-3xl border border-black/10 bg-white p-6 opacity-0 shadow-soft transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
      <div className="grid gap-8 md:grid-cols-[1fr,1fr,1fr,0.95fr]">
        {menuColumns.map((column) => (
          <div key={column.title}>
            <p className="text-xs font-semibold uppercase tracking-widest text-muted">
              {column.title}
            </p>
            <div className="mt-4 grid gap-2 text-sm font-medium text-slate">
              {column.items.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="rounded-lg px-2 py-1 hover:bg-mist hover:text-primary"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        ))}
        <div className="grid gap-4">
          {visualCards.map((card) => (
            <Link
              key={card.title}
              href={card.href}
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
