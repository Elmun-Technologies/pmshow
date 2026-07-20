import { translator, type Lang } from "@/lib/i18n";
import { EVENT } from "@/lib/config";

export default function Footer({ lang }: { lang: Lang }) {
  const tr = translator(lang);
  return (
    <footer className="mt-24 border-t border-ink-border/60 bg-ink-soft/50">
      <div className="container-x grid gap-8 py-12 sm:grid-cols-3">
        <div>
          <div className="font-display text-xl font-black">
            PROMOTORS <span className="text-gold">SHOW</span>
          </div>
          <p className="mt-2 text-sm text-white/45">
            {tr("footer.tagline")}
            <br />
            {lang === "ru" ? EVENT.venueRu : EVENT.venueUz} · {lang === "ru" ? EVENT.datesRu : EVENT.datesUz}
          </p>
        </div>
        <div>
          <div className="mb-3 text-sm font-semibold text-white/80">{tr("contacts.phone")}</div>
          <ul className="space-y-1.5 text-sm text-white/55">
            <li><a href={EVENT.phoneHref} className="hover:text-gold">{EVENT.phone}</a></li>
            <li><a href={EVENT.phone2Href} className="hover:text-gold">{EVENT.phone2}</a></li>
            <li><a href={`mailto:${EVENT.email}`} className="hover:text-gold">{EVENT.email}</a></li>
          </ul>
        </div>
        <div>
          <div className="mb-3 text-sm font-semibold text-white/80">{tr("contacts.web")}</div>
          <ul className="space-y-1.5 text-sm text-white/55">
            <li><a href={EVENT.web} target="_blank" rel="noreferrer" className="hover:text-gold">sofexpo.uz</a></li>
            <li><a href={EVENT.telegram} target="_blank" rel="noreferrer" className="hover:text-gold">Telegram</a></li>
            <li><a href={EVENT.instagram} target="_blank" rel="noreferrer" className="hover:text-gold">Instagram</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-ink-border/60 py-5 text-center text-xs text-white/40">
        © 2026 PROMOTORS SHOW SAMARKAND · {tr("footer.rights")} · {tr("footer.organizer")}: OOO «ReSOF EXPO»
      </div>
    </footer>
  );
}
