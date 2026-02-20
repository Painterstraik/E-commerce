import { NextResponse } from "next/server";
import type { PostgrestError } from "@supabase/supabase-js";
import { getSupabaseAdminClient } from "@/lib/server/supabaseAdmin";
import { fallbackProducts } from "@/lib/fallback";

type ChatbotRequest = {
  guideId: "pc-upgrade" | "pc-compatibility" | "pc-troubleshoot" | "cleaning-finder";
  answers: Record<string, string>;
};

type ProductRow = {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  stock: number;
  specs?: Record<string, string> | null;
};

const CACHE_TTL_MS = 60_000;
const queryCache = new Map<string, { expiresAt: number; data: ProductRow[] }>();

function filterByTerms(products: ProductRow[], terms: string[]) {
  const normalizedTerms = terms.map((term) => term.toLowerCase());
  return products.filter((product) => {
    const haystack = `${product.name} ${product.description} ${JSON.stringify(product.specs ?? {})}`.toLowerCase();
    return normalizedTerms.some((term) => haystack.includes(term));
  });
}

function getFallbackDomainProducts(domain: "components" | "cleaning") {
  return fallbackProducts
    .filter((item) => item.category_id === domain)
    .map((item) => ({
      id: item.id,
      name: item.name,
      slug: item.slug,
      description: item.description,
      price: item.price,
      stock: item.stock ?? 0,
      specs: item.specs ?? null
    }));
}

async function searchProducts(
  domain: "components" | "cleaning",
  terms: string[]
): Promise<{ data: ProductRow[]; error: PostgrestError | null }> {
  const cacheKey = `${domain}:${terms.sort().join("|")}`;
  const now = Date.now();
  const cached = queryCache.get(cacheKey);
  if (cached && cached.expiresAt > now) {
    return { data: cached.data, error: null };
  }

  type QueryRow = {
    id: unknown;
    name: unknown;
    slug: unknown;
    description: unknown;
    price: unknown;
    stock: unknown;
    specs: unknown;
  };
  let data: QueryRow[] | null = null;
  let error: PostgrestError | null = null;

  try {
    const supabase = getSupabaseAdminClient();
    const response = await supabase
      .from("products")
      .select("id,name,slug,description,price,stock,specs,categories!inner(type)")
      .eq("categories.type", domain)
      .limit(20);
    data = response.data as QueryRow[] | null;
    error = response.error;
  } catch (thrownError) {
    console.warn("[chatbot] supabase unavailable, using fallback products", {
      reason: thrownError instanceof Error ? thrownError.message : "unknown"
    });
  }

  if (error || !data) {
    const fallbackDomainProducts = getFallbackDomainProducts(domain);
    const filteredFallback = filterByTerms(fallbackDomainProducts, terms);
    queryCache.set(cacheKey, { expiresAt: now + CACHE_TTL_MS, data: filteredFallback });
    return { data: filteredFallback, error: null };
  }

  const normalized = data.map((row) => ({
    id: String(row.id),
    name: String(row.name),
    slug: String(row.slug),
    description: String(row.description),
    price: Number(row.price),
    stock: Number(row.stock ?? 0),
    specs: row.specs as Record<string, string> | null
  }));
  const filtered = filterByTerms(normalized, terms);

  queryCache.set(cacheKey, { expiresAt: now + CACHE_TTL_MS, data: filtered });
  return { data: filtered, error: null };
}

function normalizeNumber(value?: string) {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
}

function formatProducts(products: ProductRow[]) {
  return products.slice(0, 4).map((product) => ({
    slug: product.slug,
    name: product.name,
    price: product.price,
    stock: product.stock,
    summary: product.description
  }));
}

function troubleshootChecklist(symptom?: string, recentChange?: string) {
  if (symptom === "no-power") {
    return [
      "24-pin und CPU 8-pin Kabel neu einstecken.",
      "PSU-Schalter auf I stellen und Steckdosenleiste pruefen.",
      "Power-Switch Header auf dem Mainboard kontrollieren."
    ];
  }
  if (symptom === "no-display") {
    return [
      "Monitor an GPU statt Mainboard anschliessen.",
      "RAM einzeln in Slot A2 testen.",
      "CMOS Reset fuer 30 Sekunden durchfuehren."
    ];
  }

  const base = [
    "Nur ein RAM-Kit in A2 testen.",
    "Alle USB-Geraete trennen und Minimal-Boot probieren.",
    "BIOS mit Hersteller-Anleitung zuruecksetzen."
  ];
  if (recentChange && recentChange !== "none") {
    base.unshift("Letztes Upgrade rueckbauen und POST erneut testen.");
  }
  return base;
}

export async function POST(request: Request) {
  let body: ChatbotRequest;
  try {
    body = (await request.json()) as ChatbotRequest;
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  const answers = body.answers ?? {};

  if (body.guideId === "pc-troubleshoot") {
    return NextResponse.json({
      ok: true,
      type: "troubleshooting",
      checklist: troubleshootChecklist(answers.symptom, answers.recentChange)
    });
  }

  if (body.guideId === "pc-compatibility" || body.guideId === "pc-upgrade") {
    const missing: string[] = [];
    if (!answers.ramType || answers.ramType === "unknown") missing.push("RAM-Typ");
    if (!answers.psuWatt || answers.psuWatt === "unknown") missing.push("PSU-Watt");
    if (body.guideId === "pc-compatibility" && (!answers.formFactor || answers.formFactor === "unknown")) {
      missing.push("Formfaktor");
    }

    if (missing.length > 0) {
      return NextResponse.json({
        ok: true,
        type: "followup",
        message: `Kurz noch: Bitte ${missing.join(", ")} angeben, dann kann ich sauber pruefen.`
      });
    }

    const terms = [answers.goal, answers.ramType, answers.formFactor, "PSU", "GPU", "CPU"].filter(
      Boolean
    ) as string[];
    const { data: componentMatches } = await searchProducts("components", terms);

    const psuWatt = normalizeNumber(answers.psuWatt) ?? 0;
    const compatibleMatches = componentMatches.filter((item) => {
      const tdp = Number(item.specs?.tdp_w ?? "0");
      if (!tdp) return true;
      return tdp + 200 <= psuWatt;
    });

    if (!compatibleMatches.length) {
      console.warn("[chatbot] no component matches", { guideId: body.guideId, answers });
      return NextResponse.json({
        ok: true,
        type: "no-results",
        message: "Keine passenden Teile gefunden. Nenne bitte Sockel oder Budget genauer.",
        products: []
      });
    }

    return NextResponse.json({
      ok: true,
      type: "products",
      message:
        body.guideId === "pc-compatibility"
          ? "Kompatible Teile auf Basis deiner Angaben:"
          : "Upgrade-Empfehlungen auf Basis deiner Angaben:",
      products: formatProducts(compatibleMatches)
    });
  }

  const cleaningTerms = [answers.surface, answers.dirt, answers.application].filter(Boolean) as string[];
  const { data: cleaningMatches } = await searchProducts("cleaning", cleaningTerms);

  if (!cleaningMatches.length) {
    console.warn("[chatbot] no cleaning matches", { guideId: body.guideId, answers });
    return NextResponse.json({
      ok: true,
      type: "no-results",
      message: "Keine passenden Reiniger gefunden. Welche Oberflache und Verschmutzung genau?",
      safetyNotes: [
        "Immer erst stromlos machen.",
        "Keine Fluessigkeit direkt auf Elektronik spruehen.",
        "Bei Kontakten nur fusselfreie Tucher verwenden."
      ],
      products: []
    });
  }

  return NextResponse.json({
    ok: true,
    type: "products",
    message: "Passende Reinigungsmittel:",
    safetyNotes: [
      "Geraet ausschalten und vom Strom trennen.",
      "Spray nie direkt auf Platinen anwenden, immer ueber Tuch.",
      "ESD-sicher arbeiten, wenn Komponenten offen liegen."
    ],
    products: formatProducts(cleaningMatches)
  });
}
