import type { Category, Product } from "@acme/shared";

export const fallbackProducts: Product[] = [
  {
    id: "local-1",
    name: "AeroFlow GPU 770",
    slug: "aeroflow-gpu-770",
    description: "Solide Gaming GPU fuer 1440p.",
    price: 469,
    image_url:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=700&q=80",
    category_id: "components",
    stock: 12
  },
  {
    id: "local-2",
    name: "CryoClean Air Blast",
    slug: "cryoclean-air-blast",
    description: "Druckluft fuer empfindliche Komponenten.",
    price: 12.9,
    image_url:
      "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=400&q=80",
    category_id: "cleaning",
    stock: 40
  },
  {
    id: "local-3",
    name: "FluxCore CPU 9X",
    slug: "fluxcore-cpu-9x",
    description: "Starker 12-Core fuer Creator Workflows.",
    price: 389,
    image_url:
      "https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=700&q=80",
    category_id: "components",
    stock: 6
  },
  {
    id: "local-4",
    name: "Aurora Gaming X",
    slug: "aurora-gaming-x",
    description: "RTX 4070 + Ryzen 7 7800X3D, 32GB DDR5.",
    price: 1799,
    image_url:
      "https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=900&q=80",
    category_id: "systems",
    stock: 8
  },
  {
    id: "local-5",
    name: "Creator Studio Z",
    slug: "creator-studio-z",
    description: "RTX 4080 + Ryzen 9 7900X, 64GB DDR5.",
    price: 2399,
    image_url:
      "https://images.unsplash.com/photo-1527430253228-e93688616381?auto=format&fit=crop&w=900&q=80",
    category_id: "systems",
    stock: 6
  },
  {
    id: "local-6",
    name: "Office Silent S",
    slug: "office-silent-s",
    description: "Leise Office Konfiguration fuer Alltag und Home Office.",
    price: 899,
    image_url:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80",
    category_id: "systems",
    stock: 12
  }
];

export const fallbackCategories: Category[] = [
  {
    id: "components",
    name: "PC Komponenten",
    slug: "components",
    type: "components"
  },
  {
    id: "cleaning",
    name: "Reinigung",
    slug: "cleaning",
    type: "cleaning"
  },
  {
    id: "systems",
    name: "PC Systeme",
    slug: "systems",
    type: "components"
  }
];
