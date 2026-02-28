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
          imageSrc: "/products/systems/pc_gaming.png"
        }
      },
      {
        label: "Creator PCs",
        href: "/products?category=systems",
        preview: {
          title: "Creator PCs",
          subtitle: "Workstations fuer Rendering, Video und Streaming.",
          imageSrc: "/products/systems/pc_creator.png"
        }
      },
      {
        label: "Office PCs",
        href: "/products?category=systems",
        preview: {
          title: "Office PCs",
          subtitle: "Leise und stabile Konfigurationen fuer den Alltag.",
          imageSrc: "/products/systems/pc_office.png"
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
          imageSrc: "/products/components/amd_radeon_gpu.png"
        }
      },
      {
        label: "CPUs",
        href: "/products?category=components",
        preview: {
          title: "Prozessoren",
          subtitle: "Gaming- und Creator-CPUs mit effizienter Performance.",
          imageSrc: "/products/components/intel_chip.png"
        }
      },
      {
        label: "RAM",
        href: "/products?category=components",
        preview: {
          title: "Arbeitsspeicher",
          subtitle: "Schneller DDR Speicher fuer stabile Frametimes und Workloads.",
          imageSrc: "/products/components/ram.png"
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
          imageSrc: "/products/cleaning/druck_reini.png"
        }
      },
      {
        label: "Isopropanol",
        href: "/products?category=cleaning",
        preview: {
          title: "Isopropanol",
          subtitle: "Rueckstandsfreie Reinigung fuer Kontakte und Waermeleitpaste.",
          imageSrc: "/products/cleaning/iso_reini.png"
        }
      },
      {
        label: "Pinsel & Tuecher",
        href: "/products?category=cleaning",
        preview: {
          title: "Pinsel & Tuecher",
          subtitle: "Feine Tools fuer staubfreie und sichere Wartung.",
          imageSrc: "/products/cleaning/pinsel_reini.png"
        }
      }
    ]
  }
];

export const defaultMegaMenuItem: MegaMenuItem = megaMenuData[0].items[0];



