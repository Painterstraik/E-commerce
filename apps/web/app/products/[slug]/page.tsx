"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import type { Product } from "@acme/shared";
import { fetchPriceOffers, fetchProductBySlug } from "@/lib/api";
import { useCart } from "@/lib/cart";
import { Button } from "@/components/ui/button";
import { toBackgroundImageStyle } from "@/lib/backgroundImage";
import { normalizeGermanText } from "@/lib/utils";
import type { PriceOffer } from "@acme/shared";

export default function ProductDetailPage() {
  const params = useParams();
  const slug = params.slug as string;
  const [product, setProduct] = useState<Product | null>(null);
  const [offers, setOffers] = useState<PriceOffer[]>([]);
  const [tab, setTab] = useState<"details" | "prices">("details");
  const { addItem } = useCart();

  useEffect(() => {
    fetchProductBySlug(slug).then(setProduct);
    fetchPriceOffers(slug).then(setOffers);
  }, [slug]);

  if (!product) {
    return (
      <div className="container py-12">
        <p className="text-sm text-muted">Produkt wird geladen...</p>
      </div>
    );
  }

  return (
    <div className="container py-12">
      <div className="grid gap-8 md:grid-cols-2">
        <div
          className="aspect-[4/3] rounded-3xl border border-white/10 bg-white/5 bg-cover bg-center"
          style={toBackgroundImageStyle(product.image_url)}
        />
        <div>
          <h1 className="font-display text-3xl">{product.name}</h1>
          <div className="mt-4 flex gap-2 text-xs">
            <button
              onClick={() => setTab("details")}
              className={`rounded-full border px-3 py-1 ${
                tab === "details"
                  ? "border-glow bg-white/10 text-white"
                  : "border-white/10 text-muted"
              }`}
            >
              Details
            </button>
            <button
              onClick={() => setTab("prices")}
              className={`rounded-full border px-3 py-1 ${
                tab === "prices"
                  ? "border-glow bg-white/10 text-white"
                  : "border-white/10 text-muted"
              }`}
            >
              Preisvergleich
            </button>
          </div>

          {tab === "details" ? (
            <>
              <p className="mt-3 text-muted">
                {normalizeGermanText(product.description)}
              </p>
              {product.specs && (
                <div className="mt-4 grid gap-2 rounded-2xl border border-black/10 bg-white p-4 text-sm">
                  {Object.entries(product.specs).map(([key, value]) => (
                    <div key={key} className="flex items-center justify-between">
                      <span className="text-muted">{key}</span>
                      <span className="font-medium text-ink">{value}</span>
                    </div>
                  ))}
                </div>
              )}
              <p className="mt-4 text-xl text-primary">
                {product.price.toFixed(2)} EUR
              </p>
              <div className="mt-6 flex gap-3">
                <Button onClick={() => addItem(product)}>In den Warenkorb</Button>
                <Button variant="outline" onClick={() => history.back()}>
                  Zurück
                </Button>
              </div>
            </>
          ) : (
            <div className="mt-4 rounded-2xl border border-white/10 bg-bubble/80 p-4 text-sm">
              {offers.length === 0 ? (
                <p className="text-muted">Noch keine Preisangebote geladen.</p>
              ) : (
                <div className="grid gap-2">
                  {offers.map((offer) => (
                    <a
                      key={`${offer.shop_name}-${offer.price}`}
                      href={offer.shop_url}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-between rounded-lg border border-white/10 px-3 py-2 hover:border-glow"
                    >
                      <span>{offer.shop_name}</span>
                      <span className="text-primary">
                        {offer.price.toFixed(2)} {offer.currency}
                      </span>
                    </a>
                  ))}
                </div>
              )}
              <p className="mt-3 text-xs text-muted">
                Preise werden alle 12h aktualisiert (API Integration folgt).
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
