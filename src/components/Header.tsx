import Link from "next/link";
import LangSwitch from "./LangSwitch";
import { translator, type Lang } from "@/lib/i18n";

export default function Header({ lang }: { lang: Lang }) {
  const tr = translator(lang);
  return (
    <header className="sticky top-0 z-40 border-b border-ink-border/60 bg-ink/80 backdrop-blur-lg">
      <div className="container-x flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-lg border border-gold/50 font-display text-sm font-black text-gold">
            PS
          </span>
          <span className="hidden text-sm font-bold leading-tight tracking-wide sm:block">
            PROMOTORS <span className="text-gold">SHOW</span>
            <span className="block text-[10px] font-medium tracking-widest text-white/45">SAMARKAND 2026</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 text-sm text-white/65 md:flex">
          <a href="/#about" className="transition hover:text-gold">{tr("nav.about")}</a>
          <a href="/#program" className="transition hover:text-gold">{tr("nav.program")}</a>
          <a href="/#gallery" className="transition hover:text-gold">{tr("nav.gallery")}</a>
          <a href="/#faq" className="transition hover:text-gold">{tr("nav.faq")}</a>
        </nav>

        <div className="flex items-center gap-3">
          <LangSwitch current={lang} />
          <a href="/#buy" className="btn btn-primary hidden px-4 py-2 text-sm sm:inline-flex">
            {tr("nav.buy")}
          </a>
        </div>
      </div>
    </header>
  );
}
