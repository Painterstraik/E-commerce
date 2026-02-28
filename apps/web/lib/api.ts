import type { Category, Product } from "@acme/shared";
import { createClient } from "@supabase/supabase-js";
import { fallbackCategories, fallbackProducts } from "@/lib/fallback";
import { resolveProductImageUrl } from "@/lib/productImage";
import { supabase } from "@/lib/supabaseClient";

function isMissingCreatedAtColumn(errorMessage: string) {
  return /created_at/i.test(errorMessage) && /column/i.test(errorMessage);
}

function withResolvedImage(product: Product): Product {
  return {
    ...product,
    image_url: resolveProductImageUrl(product.image_url)
  };
}

export async function fetchProducts(): Promise<Product[]> {
  try {
    const orderedResult = await supabase
      .from("products")
      .select("*")
      .order("created_at", { ascending: false });

    if (!orderedResult.error) {
      return ((orderedResult.data ?? []) as Product[]).map(withResolvedImage);
    }

    if (!isMissingCreatedAtColumn(orderedResult.error.message)) {
      throw orderedResult.error;
    }

    const fallbackOrderResult = await supabase.from("products").select("*");
    if (fallbackOrderResult.error) {
      throw fallbackOrderResult.error;
    }
    return ((fallbackOrderResult.data ?? []) as Product[]).map(withResolvedImage);
  } catch {
    return fallbackProducts;
  }
}

export async function fetchCategories(): Promise<Category[]> {
  try {
    const { data, error } = await supabase
      .from("categories")
      .select("id,name,slug,type")
      .order("name", { ascending: true });
    if (error) {
      throw error;
    }
    return (data ?? []) as Category[];
  } catch {
    return fallbackCategories;
  }
}

export async function fetchProductBySlug(
  slug: string
): Promise<Product | null> {
  try {
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .eq("slug", slug)
      .maybeSingle();
    if (error) {
      throw error;
    }
    const product = (data as Product | null) ?? null;
    return product ? withResolvedImage(product) : null;
  } catch {
    return fallbackProducts.find((item) => item.slug === slug) ?? null;
  }
}

export async function fetchPriceOffers(slug: string) {
  try {
    const { data: product, error: productError } = await supabase
      .from("products")
      .select("id")
      .eq("slug", slug)
      .maybeSingle();
    if (productError || !product?.id) {
      return [];
    }

    const { data, error } = await supabase
      .from("price_offers")
      .select("id,product_id,shop_name,shop_url,price,currency,last_checked_at")
      .eq("product_id", product.id);

    if (error) {
      throw error;
    }

    return data ?? [];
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
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";
  if (!supabaseUrl || !supabaseAnonKey) {
    throw new Error("Order failed: Supabase env vars are missing.");
  }

  const authedSupabase = createClient(supabaseUrl, supabaseAnonKey, {
    global: {
      headers: {
        Authorization: `Bearer ${accessToken}`
      }
    },
    auth: {
      persistSession: false,
      autoRefreshToken: false
    }
  });

  const { data: order, error: orderError } = await authedSupabase
    .from("orders")
    .insert({
      user_id: payload.user_id,
      status: payload.status,
      total: payload.total
    })
    .select("id,user_id,status,total,created_at")
    .single();

  if (orderError || !order?.id) {
    throw new Error("Order failed: order record could not be created.");
  }

  const orderItems = payload.items.map((item) => ({
    order_id: order.id,
    product_id: item.product_id,
    name: item.name,
    price: item.price,
    quantity: item.quantity
  }));

  const { error: itemsError } = await authedSupabase.from("order_items").insert(orderItems);
  if (itemsError) {
    throw new Error("Order failed: order items could not be created.");
  }

  return order;
}
