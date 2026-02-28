import Link from "next/link";
import { Product } from "@acme/shared";
import { Button } from "@/components/ui/button";
import { toBackgroundImageStyle } from "@/lib/backgroundImage";
import { normalizeGermanText } from "@/lib/utils";

export function ProductCard({
  product,
  onAdd
}: {
  product: Product;
  onAdd?: (product: Product) => void;
}) {
  return (
    <div className="relative rounded-xl border border-black/10 bg-white p-4 shadow-soft">
      <Link
        href={`/products/${product.slug}`}
        aria-label={`${product.name} öffnen`}
        className="absolute inset-0 z-0 rounded-xl"
      />

      <div
        className="aspect-[4/3] w-full rounded-lg bg-gradient-to-br from-white/5 to-white/10 bg-cover bg-center"
        style={toBackgroundImageStyle(product.image_url)}
      />

      <div className="relative z-10 mt-4 flex items-start justify-between gap-3">
        <div>
          <h3 className="font-display text-lg">{product.name}</h3>
          <p className="mt-1 text-xs text-muted">
            {normalizeGermanText(product.description)}
          </p>
        </div>
        <span className="text-sm font-display text-primary">
          {product.price.toFixed(2)} EUR
        </span>
      </div>

      <div className="relative z-10 mt-4 flex items-center justify-between">
        <Link href={`/products/${product.slug}`} className="text-xs text-primary">
          Details
        </Link>
        <Button
          size="sm"
          className="relative z-20"
          onClick={() => onAdd?.(product)}
        >
          In den Warenkorb
        </Button>
      </div>
    </div>
  );
}
