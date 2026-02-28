import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";
const hasSupabaseEnv = Boolean(supabaseUrl && supabaseAnonKey);

if (!hasSupabaseEnv) {
  const message =
    "Missing NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_ANON_KEY. Set both variables to load products from Supabase.";

  if (process.env.NODE_ENV === "production") {
    throw new Error(message);
  }

  if (typeof window !== "undefined") {
    console.warn(message);
  }
}

export const supabase = createClient(
  supabaseUrl || "https://invalid-project.supabase.co",
  supabaseAnonKey || "invalid-anon-key"
);
