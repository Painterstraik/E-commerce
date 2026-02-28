import type { Category, Product } from "@acme/shared";
import { fallbackCategories, fallbackProducts } from "@/lib/fallback";

const API_URL = (process.env.NEXT_PUBLIC_API_URL || "").replace(/\/$/, "");

export async function fetchProducts(): Promise<Product[]> {
  try {
    const endpoint = API_URL ? `${API_URL}/products` : "/api/products";
    const res = await fetch(endpoint, { cache: "no-store" });
    if (!res.ok) throw new Error("Failed");
    return res.json();
  } catch {
    return fallbackProducts;
  }
}

export async function fetchCategories(): Promise<Category[]> {
  try {
    const endpoint = API_URL ? `${API_URL}/categories` : "/api/categories";
    const res = await fetch(endpoint, { cache: "no-store" });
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
    const endpoint = API_URL ? `${API_URL}/products/${slug}` : `/api/products/${slug}`;
    const res = await fetch(endpoint, {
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
    const endpoint = API_URL ? `${API_URL}/prices/${slug}` : `/api/prices/${slug}`;
    const res = await fetch(endpoint, { cache: "no-store" });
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
