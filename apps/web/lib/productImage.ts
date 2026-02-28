import { supabase } from "@/lib/supabaseClient";

const DEFAULT_IMAGE = "/products/placeholder.svg";
const DEFAULT_BUCKET = process.env.NEXT_PUBLIC_SUPABASE_PRODUCTS_BUCKET || "products";

export function resolveProductImageUrl(imageUrl?: string | null): string {
  const value = (imageUrl ?? "").trim();
  if (!value) {
    return DEFAULT_IMAGE;
  }

  if (/^https?:\/\//i.test(value) || value.startsWith("/")) {
    return value;
  }

  const normalizedPath = value.startsWith(`${DEFAULT_BUCKET}/`)
    ? value.slice(DEFAULT_BUCKET.length + 1)
    : value;

  const { data } = supabase.storage.from(DEFAULT_BUCKET).getPublicUrl(normalizedPath);
  return data.publicUrl || DEFAULT_IMAGE;
}

