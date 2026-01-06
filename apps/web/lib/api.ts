import type { Category, Product } from "@acme/shared";
import { fallbackCategories, fallbackProducts } from "@/lib/fallback";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export async function fetchProducts(): Promise<Product[]> {
  try {
    const res = await fetch(`${API_URL}/products`, { cache: "no-store" });
    if (!res.ok) throw new Error("Failed");
    return res.json();
  } catch {
    return fallbackProducts;
  }
}

export async function fetchCategories(): Promise<Category[]> {
  try {
    const res = await fetch(`${API_URL}/categories`, { cache: "no-store" });
    if (!res.ok) throw new Error("Failed");
    return res.json();
  } catch {
    return fallbackCategories;
  }
}

export async function fetchProductBySlug(
  slug: string
): Promise<Product | null> {
  try {
    const res = await fetch(`${API_URL}/products/${slug}`, {
      cache: "no-store"
    });
    if (!res.ok) return null;
    return res.json();
  } catch {
    return fallbackProducts.find((item) => item.slug === slug) ?? null;
  }
}

export async function fetchPriceOffers(slug: string) {
  const res = await fetch(`${API_URL}/prices/${slug}`, { cache: "no-store" });
  if (!res.ok) {
    return [];
  }
  return res.json();
}

export async function createOrder(
  payload: {
  user_id: string;
  status: "created" | "paid" | "shipped";
  total: number;
  items: Array<{ product_id: string; name: string; price: number; quantity: number }>;
},
  accessToken: string
) {
  const res = await fetch(`${API_URL}/orders`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${accessToken}`
    },
    body: JSON.stringify(payload)
  });
  if (!res.ok) {
    throw new Error("Order failed");
  }
  return res.json();
}
