export function Footer() {
  return (
    <footer className="border-t border-primary/30 bg-primary py-10 text-white">
      <div className="container grid gap-6 md:grid-cols-4 md:divide-x md:divide-white/25">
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
        <div className="md:pl-6">
          <p className="text-sm font-semibold text-white/95">Zahlungsarten</p>
          <div className="mt-3 flex flex-wrap gap-2 text-[11px] font-bold tracking-wide">
            <span className="payment-badge inline-flex min-h-7 items-center rounded-md bg-white px-2.5 py-1">
              <span className="-skew-x-12 text-[12px] font-black italic tracking-tight text-[#1A1F71]">
                VISA
              </span>
            </span>
            <span className="payment-badge inline-flex min-h-7 items-center gap-1.5 rounded-md bg-white px-2.5 py-1 text-[#1f2937]">
              <span className="relative inline-flex w-5 items-center">
                <span className="h-2.5 w-2.5 rounded-full bg-[#EB001B]" />
                <span className="-ml-1 h-2.5 w-2.5 rounded-full bg-[#F79E1B]" />
              </span>
              <span className="text-[10px] font-semibold tracking-tight">
                Mastercard
              </span>
            </span>
            <span className="payment-badge inline-flex min-h-7 items-center rounded-md bg-white px-2.5 py-1">
              <span className="text-[11px] font-black tracking-tight">
                <span className="text-[#003087]">Pay</span>
                <span className="text-[#009CDE]">Pal</span>
              </span>
            </span>
            <span className="payment-badge inline-flex min-h-7 items-center rounded-md bg-[#FFB3C7] px-2.5 py-1 text-[#111827]">
              <span className="text-[11px] font-black lowercase tracking-tight">
                klarna.
              </span>
            </span>
            <span className="payment-badge inline-flex min-h-7 items-center gap-1 rounded-md bg-white px-2.5 py-1 text-black">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="h-3.5 w-3.5 fill-current"
              >
                <path d="M16.74 12.33c.02-2.13 1.74-3.15 1.82-3.2-1-1.46-2.55-1.66-3.1-1.68-1.32-.14-2.58.78-3.25.78-.68 0-1.72-.76-2.83-.74-1.45.02-2.78.84-3.52 2.13-1.5 2.6-.38 6.45 1.08 8.56.72 1.04 1.57 2.2 2.7 2.16 1.08-.04 1.5-.7 2.82-.7 1.33 0 1.7.7 2.85.67 1.18-.02 1.93-1.06 2.64-2.11.82-1.2 1.15-2.36 1.17-2.42-.03-.01-2.25-.87-2.23-3.45zM14.6 6.02c.6-.72 1-1.72.89-2.72-.87.03-1.93.58-2.56 1.3-.57.65-1.06 1.67-.93 2.65.97.07 1.97-.49 2.6-1.23z" />
              </svg>
              <span className="text-[11px] font-semibold tracking-tight">
                Pay
              </span>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
