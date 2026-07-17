"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";

/** Buyurtma "pending" bo'lsa, holatni davriy tekshiradi va to'langach sahifani yangilaydi. */
export default function OrderPoller({ orderId, active }: { orderId: string; active: boolean }) {
  const router = useRouter();
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (!active) return;
    timer.current = setInterval(async () => {
      try {
        const res = await fetch(`/api/orders/${orderId}`, { cache: "no-store" });
        const data = await res.json();
        if (data.status === "paid") router.refresh();
      } catch {
        /* ignore */
      }
    }, 4000);
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [orderId, active, router]);

  return null;
}
