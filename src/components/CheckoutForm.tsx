"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { translator, formatSom, type Lang } from "@/lib/i18n";

export default function CheckoutForm({ lang, unitPrice }: { lang: Lang; unitPrice: number }) {
  const tr = translator(lang);
  const router = useRouter();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("+998 ");
  const [email, setEmail] = useState("");
  const [qty, setQty] = useState(1);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const total = unitPrice * qty;

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (name.trim().length < 3) return setError(tr("buy.err_name"));
    const digits = phone.replace(/\D/g, "");
    if (digits.length < 9) return setError(tr("buy.err_phone"));

    setLoading(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ buyer_name: name.trim(), phone: phone.trim(), email: email.trim() || null, quantity: qty }),
      });
      const data = await res.json();
      if (!res.ok || !data.id) throw new Error(data.error || "failed");
      router.push(`/order/${data.id}?lang=${lang}`);
    } catch {
      setError(tr("buy.err_generic"));
      setLoading(false);
    }
  }

  return (
    <form onSubmit={submit} className="card p-6 sm:p-8">
      <h3 className="font-display text-2xl font-bold">{tr("buy.title")}</h3>
      <p className="mt-1 text-sm text-white/60">{tr("buy.subtitle")}</p>

      <div className="mt-6 space-y-4">
        <div>
          <label className="label">{tr("buy.name")}</label>
          <input className="input" value={name} onChange={(e) => setName(e.target.value)} placeholder={tr("buy.name_ph")} />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="label">{tr("buy.phone")}</label>
            <input className="input" value={phone} onChange={(e) => setPhone(e.target.value)} inputMode="tel" placeholder="+998 90 123 45 67" />
          </div>
          <div>
            <label className="label">{tr("buy.email")}</label>
            <input className="input" value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder={tr("buy.email_ph")} />
          </div>
        </div>

        <div>
          <label className="label">{tr("buy.qty")}</label>
          <div className="flex items-center gap-3">
            <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} className="btn btn-outline h-11 w-11 !px-0 text-xl">−</button>
            <input
              className="input w-20 text-center text-lg font-bold"
              value={qty}
              onChange={(e) => setQty(Math.min(50, Math.max(1, Number(e.target.value.replace(/\D/g, "")) || 1)))}
              inputMode="numeric"
            />
            <button type="button" onClick={() => setQty((q) => Math.min(50, q + 1))} className="btn btn-outline h-11 w-11 !px-0 text-xl">+</button>
            <span className="ml-1 text-sm text-white/50">× {formatSom(unitPrice)} {tr("common.currency")}</span>
          </div>
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between rounded-xl border border-gold/30 bg-gold/5 px-4 py-3">
        <span className="text-sm text-white/60">{tr("buy.total")}</span>
        <span className="font-display text-2xl font-black text-gold">{formatSom(total)} <span className="text-base font-sans text-white/60">{tr("common.currency")}</span></span>
      </div>

      {error && <p className="mt-3 rounded-lg bg-brand/15 px-3 py-2 text-sm text-brand-light">{error}</p>}

      <button type="submit" disabled={loading} className="btn btn-primary mt-5 w-full text-lg disabled:opacity-60">
        {loading ? tr("buy.processing") : tr("buy.submit")}
      </button>
    </form>
  );
}
