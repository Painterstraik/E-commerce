import { NextResponse } from "next/server";
import { fallbackCategories } from "@/lib/fallback";
import { getSupabaseAdminClient } from "@/lib/server/supabaseAdmin";

export async function GET() {
  try {
    const supabase = getSupabaseAdminClient();
    const { data, error } = await supabase
      .from("categories")
      .select("id,name,slug,type");
    if (error) {
      throw error;
    }
    return NextResponse.json(data ?? []);
  } catch {
    return NextResponse.json(fallbackCategories);
  }
}

