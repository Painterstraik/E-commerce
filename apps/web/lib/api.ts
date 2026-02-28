import type { Category, Product } from "@acme/shared";
import { fallbackCategories, fallbackProducts } from "@/lib/fallback";

export async function fetchProducts(): Promise<Product[]> {
  try {
    const res = await fetch("/api/products", { cache: "no-store" });
    if (!res.ok) throw new Error("Failed");
    return res.json();
  } catch {
    return fallbackProducts;
  }
}

export async function fetchCategories(): Promise<Category[]> {
  try {
    const res = await fetch("/api/categories", { cache: "no-store" });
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
    const res = await fetch(`/api/products/${slug}`, {
      cache: "no-store"
    });
    if (!res.ok) return null;
    return res.json();
  } catch {
    return fallbackProducts.find((item) => item.slug === slug) ?? null;
  }
}

export async function fetchPriceOffers(slug: string) {
  try {
    const res = await fetch(`/api/prices/${slug}`, { cache: "no-store" });
    if (!res.ok) {
      return [];
    }
    return res.json();
  } catch {
    return [];
  }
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
  const res = await fetch("/api/orders", {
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
