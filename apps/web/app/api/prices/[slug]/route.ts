import { NextResponse } from "next/server";
import { getSupabaseAdminClient } from "@/lib/server/supabaseAdmin";

export async function GET(_: Request, context: { params: { slug: string } }) {
  const { slug } = context.params;

  try {
    const supabase = getSupabaseAdminClient();
    const { data: product, error: productError } = await supabase
      .from("products")
      .select("id")
      .eq("slug", slug)
      .maybeSingle();

    if (productError || !product?.id) {
      return NextResponse.json([]);
    }

    const { data, error } = await supabase
      .from("price_offers")
      .select("shop_name,shop_url,price,currency")
      .eq("product_id", product.id);

    if (error) {
      throw error;
    }

    return NextResponse.json(data ?? []);
  } catch {
    return NextResponse.json([]);
  }
}

