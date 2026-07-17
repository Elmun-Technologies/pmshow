"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import type { Lang } from "@/lib/i18n";

export default function LangSwitch({ current }: { current: Lang }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  function set(lang: Lang) {
    if (lang === current) return;
    document.cookie = `lang=${lang}; path=/; max-age=31536000; samesite=lax`;
    startTransition(() => router.refresh());
  }

  const langs: { code: Lang; label: string }[] = [
    { code: "uz", label: "UZ" },
    { code: "ru", label: "RU" },
  ];

  return (
    <div className="inline-flex overflow-hidden rounded-lg border border-ink-border text-sm" aria-busy={pending}>
      {langs.map((l) => (
        <button
          key={l.code}
          onClick={() => set(l.code)}
          className={`px-3 py-1.5 font-semibold transition ${
            current === l.code ? "bg-brand text-white" : "bg-transparent text-white/60 hover:text-white"
          }`}
        >
          {l.label}
        </button>
      ))}
    </div>
  );
}
