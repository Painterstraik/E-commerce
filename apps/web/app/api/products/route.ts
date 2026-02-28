import { NextResponse } from "next/server";
import { fallbackProducts } from "@/lib/fallback";
import { getSupabaseAdminClient } from "@/lib/server/supabaseAdmin";

export async function GET() {
  try {
    const supabase = getSupabaseAdminClient();
    const { data, error } = await supabase.from("products").select("*").limit(200);
    if (error) {
      throw error;
    }
    return NextResponse.json(data ?? []);
  } catch {
    return NextResponse.json(fallbackProducts);
  }
}

