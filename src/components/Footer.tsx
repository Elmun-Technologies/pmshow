import { translator, type Lang } from "@/lib/i18n";
import { EVENT } from "@/lib/config";

export default function Footer({ lang }: { lang: Lang }) {
  const tr = translator(lang);
  return (
    <footer className="mt-24 border-t border-ink-border/60 bg-ink-soft/40">
      <div className="container-x grid gap-8 py-12 sm:grid-cols-3">
        <div>
          <div className="text-lg font-black">
            PROMOTORS<span className="text-brand">SHOW</span>
          </div>
          <p className="mt-2 text-sm text-white/50">{EVENT.venueUz} · {lang === "ru" ? EVENT.datesRu : EVENT.datesUz}</p>
        </div>
        <div>
          <div className="mb-3 text-sm font-semibold text-white/80">{tr("footer.contacts")}</div>
          <ul className="space-y-1.5 text-sm text-white/60">
            <li><a href={EVENT.phoneHref} className="hover:text-white">{EVENT.phone}</a></li>
            <li><a href="mailto:info@sofexpo.uz" className="hover:text-white">info@sofexpo.uz</a></li>
          </ul>
        </div>
        <div>
          <div className="mb-3 text-sm font-semibold text-white/80">{tr("footer.follow")}</div>
          <ul className="space-y-1.5 text-sm text-white/60">
            <li><a href={EVENT.telegram} target="_blank" rel="noreferrer" className="hover:text-white">Telegram</a></li>
            <li><a href={EVENT.instagram} target="_blank" rel="noreferrer" className="hover:text-white">Instagram</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-ink-border/60 py-5 text-center text-xs text-white/40">
        © 2026 PROMOTORS SHOW SAMARKAND · {tr("footer.rights")} · {tr("footer.organizer")}: OOO «RESOF EXPO»
      </div>
    </footer>
  );
}
