"use client";

import { useEffect, useState } from "react";
import { formatSom } from "@/lib/i18n";

/** Skroll paytida pastda paydo bo'ladigan doimiy "Bilet olish" paneli (konversiya uchun). */
export default function StickyBuyBar({
  price,
  currency,
  cta,
  priceLabel,
}: {
  price: number;
  currency: string;
  cta: string;
  priceLabel: string;
}) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-50 border-t border-gold/30 bg-ink/95 backdrop-blur-lg transition-transform duration-300 no-print ${
        show ? "translate-y-0" : "translate-y-full"
      }`}
    >
      <div className="container-x flex items-center justify-between gap-3 py-3">
        <div className="leading-tight">
          <div className="text-[11px] uppercase tracking-wide text-white/50">{priceLabel}</div>
          <div className="font-display text-lg font-black text-gold">
            {formatSom(price)} <span className="text-xs font-sans font-medium text-white/60">{currency}</span>
          </div>
        </div>
        <a href="#buy" className="btn btn-primary flex-1 max-w-xs sm:flex-none">
          🎟️ {cta}
        </a>
      </div>
    </div>
  );
}
