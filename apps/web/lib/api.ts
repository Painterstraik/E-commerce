import type { Category, Product } from "@acme/shared";
import { createClient } from "@supabase/supabase-js";
import { fallbackCategories, fallbackProducts } from "@/lib/fallback";
import { resolveProductImageUrl } from "@/lib/productImage";
import { supabase } from "@/lib/supabaseClient";

function isMissingCreatedAtColumn(errorMessage: string) {
  return /created_at/i.test(errorMessage) && /column/i.test(errorMessage);
}

const systemImageBySlug: Record<string, string> = {
  "aurora-gaming-x": "/products/systems/pc_gaming.png",
  "creator-studio-z": "/products/systems/pc_creator.png",
  "office-silent-s": "/products/systems/pc_office.png"
};

const cleaningImageBySlug: Record<string, string> = {
  "cryoclean-air-blast": "/products/cleaning/druck_reini.png",
  "cryoclean-air-pro": "/products/cleaning/druck_reini.png",
  "cryoclean-air-mini": "/products/cleaning/druck_reini.png",
  "air-duster-pro-xl": "/products/cleaning/druck_reini.png",
  "dustguard-blower": "/products/cleaning/druck_reini.png",
  "cleanair-station": "/products/cleaning/druck_reini.png",
  "antidust-case-spray": "/products/cleaning/sprueh_reini.png",
  "pureiso-99": "/products/cleaning/iso_reini.png",
  "pureiso-70": "/products/cleaning/iso_reini.png",
  "isopropanol-500ml": "/products/cleaning/iso_reini.png",
  "staticsafe-brush-set": "/products/cleaning/pinsel_reini.png",
  "case-brush-pro": "/products/cleaning/pinsel_reini.png",
  "keyfresh-brush": "/products/cleaning/pinsel_reini.png",
  "brush-ultra": "/products/cleaning/pinsel_reini.png",
  "pureiso-wipes": "/products/cleaning/mikrotuch_reini.png",
  "screensafe-wipes": "/products/cleaning/mikrotuch_reini.png",
  "screensafe-cloth-pack": "/products/cleaning/mikrotuch_reini.png",
  "microfiber-duo-pack": "/products/cleaning/mikrotuch_reini.png",
  "staticsafe-cloth": "/products/cleaning/mikrotuch_reini.png",
  "toolclean-kit": "/products/cleaning/toolclean_reini.png",
  "travel-clean-kit": "/products/cleaning/toolclean_reini.png",
  "electrosafe-gloves": "/products/cleaning/handschu_reini.png"
};

const REMOVED_PRODUCT_SLUGS = new Set([
  "cableclean-kit",
  "casefoam-cleaner",
  "thermalclean-applicator",
  "dustguard-filter-pack",
  "dustguard-vacuum-mini",
  "thermalclean-paste-remover",
  "dust-seal-strips",
  "cable-ties-pack",
  "fan-bearing-oil",
  "portcover-kit",
  "port-dust-caps",
  "thermal-paste-kit",
  "antistatic-spray",
  "screensafe-wipes",
  "keycap-cleaner",
  "keyfresh-gel",
  "screensafe-cleaner",
  "fanclean-kit",
  "portclean-sticks"
]);

function isRemovedProduct(product: Product) {
  if (REMOVED_PRODUCT_SLUGS.has(product.slug)) {
    return true;
  }

  const name = product.name.trim().toLowerCase();
  return name === "reinigungsgel für tastaturen" || name === "reinigungsgel fuer tastaturen";
}

function withoutRemovedProducts(products: Product[]) {
  return products.filter((product) => !isRemovedProduct(product));
}

function withResolvedImage(product: Product): Product {
  const forcedSystemImage = systemImageBySlug[product.slug];
  const forcedCleaningImage = cleaningImageBySlug[product.slug];
  const name = product.name.toLowerCase();
  const forcedNameImage =
    name === "display wipes 50 stück" || name === "display wipes 50 stueck"
      ? "/products/cleaning/mikrotuch_reini.png"
      : undefined;

  return {
    ...product,
    image_url: resolveProductImageUrl(
      forcedSystemImage ?? forcedCleaningImage ?? forcedNameImage ?? product.image_url
    )
  };
}

export async function fetchProducts(): Promise<Product[]> {
  try {
    const orderedResult = await supabase
      .from("products")
      .select("*")
      .order("created_at", { ascending: false });

    if (!orderedResult.error) {
      return withoutRemovedProducts(
        ((orderedResult.data ?? []) as Product[]).map(withResolvedImage)
      );
    }

    if (!isMissingCreatedAtColumn(orderedResult.error.message)) {
      throw orderedResult.error;
    }

    const fallbackOrderResult = await supabase.from("products").select("*");
    if (fallbackOrderResult.error) {
      throw fallbackOrderResult.error;
    }

    return withoutRemovedProducts(
      ((fallbackOrderResult.data ?? []) as Product[]).map(withResolvedImage)
    );
  } catch {
    return fallbackProducts.filter(
      (product) => !REMOVED_PRODUCT_SLUGS.has(product.slug)
    );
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

export async function fetchProductBySlug(slug: string): Promise<Product | null> {
  if (REMOVED_PRODUCT_SLUGS.has(slug)) {
    return null;
  }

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
    if (!product || isRemovedProduct(product)) {
      return null;
    }
    return withResolvedImage(product);
  } catch {
    const fallback = fallbackProducts.find((item) => item.slug === slug) ?? null;
    if (!fallback || isRemovedProduct(fallback)) {
      return null;
    }
    return withResolvedImage(fallback);
  }
}

export async function fetchPriceOffers(slug: string) {
  if (REMOVED_PRODUCT_SLUGS.has(slug)) {
    return [];
  }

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


