"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { translator, type Lang } from "@/lib/i18n";

export default function PaymentButtons({
  lang,
  orderId,
  paymeUrl,
  clickUrl,
  allowMock,
}: {
  lang: Lang;
  orderId: string;
  paymeUrl: string | null;
  clickUrl: string | null;
  allowMock: boolean;
}) {
  const tr = translator(lang);
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function mockPay() {
    setLoading(true);
    try {
      const res = await fetch("/api/pay/mock", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderId }),
      });
      if (res.ok) router.refresh();
      else setLoading(false);
    } catch {
      setLoading(false);
    }
  }

  return (
    <div className="mt-6 space-y-3">
      <div className="text-sm font-semibold text-white/70">{tr("pay.choose")}</div>

      {paymeUrl && (
        <a href={paymeUrl} className="btn w-full bg-[#33d0c9] text-black hover:opacity-90">
          {tr("pay.payme")}
        </a>
      )}
      {clickUrl && (
        <a href={clickUrl} className="btn w-full bg-[#0067ff] text-white hover:opacity-90">
          {tr("pay.click")}
        </a>
      )}

      {allowMock && (
        <div className="rounded-xl border border-yellow-500/30 bg-yellow-500/5 p-3">
          <button onClick={mockPay} disabled={loading} className="btn btn-outline w-full disabled:opacity-60">
            {loading ? tr("common.loading") : tr("pay.mock")}
          </button>
          <p className="mt-2 text-xs text-yellow-300/70">{tr("pay.mock_note")}</p>
        </div>
      )}
    </div>
  );
}
