export function Footer() {
  return (
    <footer className="border-t border-black/10 bg-white py-10">
      <div className="container grid gap-6 md:grid-cols-3">
        <div>
          <h3 className="font-display text-lg">Bubble PC Shop</h3>
          <p className="mt-2 text-sm text-muted">
            Komponenten, Builds und Reinigung - alles, was deine Hardware liebt.
          </p>
        </div>
        <div className="text-sm text-muted">
          <p>Kontakt: hello@bubblepc.shop</p>
          <p>Versand in 2-4 Werktagen</p>
        </div>
        <div className="text-sm text-muted">
          <p>Rueckgabe: 30 Tage</p>
          <p>Support: Mo-Fr 9-17 Uhr</p>
        </div>
      </div>
    </footer>
  );
}
