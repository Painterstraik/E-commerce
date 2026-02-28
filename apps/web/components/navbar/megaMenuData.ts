export type MegaMenuPreview = {
  title: string;
  subtitle: string;
  imageSrc: string;
};

export type MegaMenuItem = {
  label: string;
  href: string;
  preview: MegaMenuPreview;
};

export type MegaMenuSection = {
  sectionTitle: string;
  items: MegaMenuItem[];
};

export const megaMenuData: MegaMenuSection[] = [
  {
    sectionTitle: "Special Editions",
    items: [
      {
        label: "Gaming PCs",
        href: "/products?category=systems",
        preview: {
          title: "Gaming PCs",
          subtitle: "High-FPS Builds fuer kompetitives Gaming und AAA Titel.",
          imageSrc:
            "https://images.unsplash.com/photo-1598550476439-6847785fcea6?auto=format&fit=crop&w=1200&q=80"
        }
      },
      {
        label: "Creator PCs",
        href: "/products?category=systems",
        preview: {
          title: "Creator PCs",
          subtitle: "Workstations fuer Rendering, Video und Streaming.",
          imageSrc:
            "https://images.unsplash.com/photo-1547082299-de196ea013d6?auto=format&fit=crop&w=1200&q=80"
        }
      },
      {
        label: "Office PCs",
        href: "/products?category=systems",
        preview: {
          title: "Office PCs",
          subtitle: "Leise und stabile Konfigurationen fuer den Alltag.",
          imageSrc:
            "https://images.unsplash.com/photo-1497215842964-222b430dc094?auto=format&fit=crop&w=1200&q=80"
        }
      }
    ]
  },
  {
    sectionTitle: "Gaming Components",
    items: [
      {
        label: "GPUs",
        href: "/products?category=components",
        preview: {
          title: "Grafikkarten",
          subtitle: "Aktuelle GPUs fuer 1080p bis 4K mit starkem Preis-Leistungs-Verhaeltnis.",
          imageSrc:
            "https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&w=1200&q=80"
        }
      },
      {
        label: "CPUs",
        href: "/products?category=components",
        preview: {
          title: "Prozessoren",
          subtitle: "Gaming- und Creator-CPUs mit effizienter Performance.",
          imageSrc:
            "https://images.unsplash.com/photo-1555617981-dac3880eac6e?auto=format&fit=crop&w=1200&q=80"
        }
      },
      {
        label: "RAM",
        href: "/products?category=components",
        preview: {
          title: "Arbeitsspeicher",
          subtitle: "Schneller DDR Speicher fuer stabile Frametimes und Workloads.",
          imageSrc:
            "https://images.unsplash.com/photo-1562976540-1502c2145186?auto=format&fit=crop&w=1200&q=80"
        }
      }
    ]
  },
  {
    sectionTitle: "Care & Cleaning",
    items: [
      {
        label: "Druckluft",
        href: "/products?category=cleaning",
        preview: {
          title: "Druckluft",
          subtitle: "Sanfte Reinigung fuer Gehaeuse, Luefter und Kuehler.",
          imageSrc:
            "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1200&q=80"
        }
      },
      {
        label: "Isopropanol",
        href: "/products?category=cleaning",
        preview: {
          title: "Isopropanol",
          subtitle: "Rueckstandsfreie Reinigung fuer Kontakte und Waermeleitpaste.",
          imageSrc:
            "https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?auto=format&fit=crop&w=1200&q=80"
        }
      },
      {
        label: "Pinsel & Tuecher",
        href: "/products?category=cleaning",
        preview: {
          title: "Pinsel & Tuecher",
          subtitle: "Feine Tools fuer staubfreie und sichere Wartung.",
          imageSrc:
            "https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&w=1200&q=80"
        }
      }
    ]
  }
];

export const defaultMegaMenuItem: MegaMenuItem = megaMenuData[0].items[0];
