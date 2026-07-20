"use client";

import { useEffect, useState } from "react";

type Parts = { d: number; h: number; m: number; s: number };

function diff(target: number): Parts {
  const ms = Math.max(0, target - Date.now());
  return {
    d: Math.floor(ms / 86400000),
    h: Math.floor((ms / 3600000) % 24),
    m: Math.floor((ms / 60000) % 60),
    s: Math.floor((ms / 1000) % 60),
  };
}

export default function Countdown({
  target,
  labels,
}: {
  target: string; // ISO sana
  labels: { d: string; h: string; m: string; s: string };
}) {
  const targetMs = new Date(target).getTime();
  const [p, setP] = useState<Parts | null>(null);

  useEffect(() => {
    setP(diff(targetMs));
    const id = setInterval(() => setP(diff(targetMs)), 1000);
    return () => clearInterval(id);
  }, [targetMs]);

  const items = [
    { v: p?.d, l: labels.d },
    { v: p?.h, l: labels.h },
    { v: p?.m, l: labels.m },
    { v: p?.s, l: labels.s },
  ];

  return (
    <div className="flex gap-2.5 sm:gap-3">
      {items.map((it, i) => (
        <div
          key={i}
          className="min-w-[62px] rounded-xl border border-gold/25 bg-black/40 px-2 py-2.5 text-center backdrop-blur sm:min-w-[72px]"
        >
          <div className="font-display text-2xl font-black tabular-nums text-gold sm:text-3xl">
            {p ? String(it.v).padStart(2, "0") : "--"}
          </div>
          <div className="mt-0.5 text-[10px] uppercase tracking-wider text-white/50">{it.l}</div>
        </div>
      ))}
    </div>
  );
}
