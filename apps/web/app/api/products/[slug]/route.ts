import { NextResponse } from "next/server";
import { fallbackProducts } from "@/lib/fallback";
import { getSupabaseAdminClient } from "@/lib/server/supabaseAdmin";

export async function GET(_: Request, context: { params: { slug: string } }) {
  const { slug } = context.params;

  try {
    const supabase = getSupabaseAdminClient();
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .eq("slug", slug)
      .maybeSingle();

    if (error) {
      throw error;
    }
    if (!data) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }
    return NextResponse.json(data);
  } catch {
    const fallback = fallbackProducts.find((item) => item.slug === slug);
    if (!fallback) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }
    return NextResponse.json(fallback);
  }
}

