export function Footer() {
  return (
    <footer className="border-t border-primary/30 bg-primary py-10 text-white">
      <div className="container grid gap-6 md:grid-cols-3 md:divide-x md:divide-white/25">
        <div>
          <h3 className="font-display text-xl font-black tracking-tight">
            Plug & Scrub
          </h3>
          <p className="mt-2 text-sm text-white/85">
            Komponenten, Pre-Builds und Reinigung - alles, was deine Hardware
            liebt.
          </p>
        </div>
        <div className="text-sm text-white/85 md:pl-6">
          <p>Kontakt: plugundscrub@gmail.com</p>
          <p>Versand in 2-4 Werktagen</p>
        </div>
        <div className="text-sm text-white/85 md:pl-6">
          <p>Rückgabe: 30 Tage</p>
          <p>Support: Mo-Fr 9-17 Uhr</p>
        </div>
      </div>
    </footer>
  );
}
