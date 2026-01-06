import { Suspense } from "react";
import ProductsClient from "./ProductsClient";

export default function ProductsPage() {
  return (
    <div className="container py-12">
      <h1 className="font-display text-3xl">Produkte</h1>
      <p className="text-sm text-muted">
        Komponenten, Builds und Reinigungsutensilien im Shop-Design.
      </p>
      <div className="mt-8">
        <Suspense fallback={<div>Lade Produkte…</div>}>
          <ProductsClient />
        </Suspense>
      </div>
    </div>
  );
}
