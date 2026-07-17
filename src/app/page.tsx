import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CheckoutForm from "@/components/CheckoutForm";
import { getLang } from "@/lib/lang-server";
import { translator, formatSom } from "@/lib/i18n";
import { TICKET_PRICE_UZS, EVENT } from "@/lib/config";

export default async function Home() {
  const lang = await getLang();
  const tr = translator(lang);
  const dates = lang === "ru" ? EVENT.datesRu : EVENT.datesUz;

  const programs = [
    { icon: "🏎️", t: tr("program.drift"), d: tr("program.drift_d") },
    { icon: "🔊", t: tr("program.audio"), d: tr("program.audio_d") },
    { icon: "🛠️", t: tr("program.tuning"), d: tr("program.tuning_d") },
    { icon: "🚗", t: tr("program.retro"), d: tr("program.retro_d") },
    { icon: "🏁", t: tr("program.supercars"), d: tr("program.supercars_d") },
    { icon: "🛺", t: tr("program.carts"), d: tr("program.carts_d") },
  ];

  const faqs = [
    { q: tr("faq.q1"), a: tr("faq.a1") },
    { q: tr("faq.q2"), a: tr("faq.a2") },
    { q: tr("faq.q3"), a: tr("faq.a3") },
    { q: tr("faq.q4"), a: tr("faq.a4") + EVENT.phone },
  ];

  return (
    <>
      <Header lang={lang} />

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="container-x grid gap-10 py-16 lg:grid-cols-2 lg:items-center lg:py-24">
          <div className="animate-fade-up">
            <span className="inline-flex items-center gap-2 rounded-full border border-brand/40 bg-brand/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-brand-light">
              {tr("hero.badge")}
            </span>
            <h1 className="mt-5 text-4xl font-black leading-[1.05] sm:text-5xl lg:text-6xl">
              PROMOTORS<span className="text-brand"> SHOW</span>
              <span className="block text-2xl font-bold text-white/80 sm:text-3xl">SAMARKAND 2026</span>
            </h1>
            <p className="mt-5 max-w-md text-lg text-white/65">{tr("hero.subtitle")}</p>

            <div className="mt-6 flex flex-wrap items-center gap-4 text-sm">
              <span className="inline-flex items-center gap-2 rounded-lg border border-ink-border bg-ink-card/60 px-3 py-2">
                📅 {dates}
              </span>
              <span className="inline-flex items-center gap-2 rounded-lg border border-ink-border bg-ink-card/60 px-3 py-2">
                📍 {lang === "ru" ? EVENT.venueRu : EVENT.venueUz}
              </span>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a href="#buy" className="btn btn-primary text-lg">🎟️ {tr("hero.cta")}</a>
              <div className="text-sm text-white/60">
                {tr("hero.price_from")}
                <div className="text-xl font-black text-white">
                  {formatSom(TICKET_PRICE_UZS)} <span className="text-sm font-medium text-white/50">{tr("common.currency")}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Ticket-style card */}
          <div className="animate-fade-up [animation-delay:120ms]">
            <div className="relative mx-auto max-w-sm">
              <div className="card overflow-hidden p-0 shadow-2xl">
                <div className="bg-gradient-to-br from-brand to-brand-dark p-6 text-white">
                  <div className="text-xs font-semibold uppercase tracking-widest opacity-80">E-TICKET</div>
                  <div className="mt-2 text-2xl font-black leading-tight">PROMOTORS SHOW</div>
                  <div className="text-sm opacity-90">SAMARKAND 2026</div>
                </div>
                <div className="flex items-center justify-between border-b border-dashed border-ink-border px-6 py-4 text-sm">
                  <div>
                    <div className="text-white/45">{tr("hero.dates").split(",")[0]}</div>
                    <div className="font-semibold">{dates}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-white/45">{tr("hero.price_from")}</div>
                    <div className="font-black text-brand-light">{formatSom(TICKET_PRICE_UZS)}</div>
                  </div>
                </div>
                <div className="grid place-items-center gap-2 p-6">
                  <div className="grid h-28 w-28 place-items-center rounded-lg bg-white/5" aria-hidden>
                    <div className="grid grid-cols-5 gap-1">
                      {Array.from({ length: 25 }).map((_, i) => (
                        <span key={i} className={`h-2.5 w-2.5 rounded-[2px] ${[0,2,3,6,7,8,11,12,16,18,19,22,24].includes(i) ? "bg-white/80" : "bg-white/15"}`} />
                      ))}
                    </div>
                  </div>
                  <div className="text-xs text-white/40">QR · {lang === "ru" ? "вход на фестиваль" : "festivalga kirish"}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="container-x py-16">
        <h2 className="text-3xl font-bold">{tr("info.about_title")}</h2>
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <p className="text-white/70">{tr("info.about_1")}</p>
          <p className="text-white/70">{tr("info.about_2")}</p>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          <Stat big="10 000+" small={tr("info.stat_visitors")} />
          <Stat big="3" small={tr("info.stat_days")} />
          <Stat big={formatSom(TICKET_PRICE_UZS)} small={tr("info.stat_price")} />
        </div>
      </section>

      {/* PROGRAM */}
      <section id="program" className="container-x py-16">
        <h2 className="text-3xl font-bold">{tr("program.title")}</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {programs.map((p) => (
            <div key={p.t} className="card p-6 transition hover:border-brand/40">
              <div className="text-3xl">{p.icon}</div>
              <h3 className="mt-3 text-lg font-bold">{p.t}</h3>
              <p className="mt-1 text-sm text-white/55">{p.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* BUY */}
      <section id="buy" className="container-x scroll-mt-20 py-16">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
          <div className="lg:sticky lg:top-24">
            <h2 className="text-3xl font-bold">{tr("nav.buy")}</h2>
            <p className="mt-3 max-w-md text-white/65">{tr("buy.subtitle")}</p>
            <ul className="mt-6 space-y-3 text-sm text-white/70">
              <li className="flex gap-3"><span className="text-brand">✓</span> {tr("faq.a1")}</li>
              <li className="flex gap-3"><span className="text-brand">✓</span> {tr("faq.a3")}</li>
              <li className="flex gap-3"><span className="text-brand">✓</span> Payme / Click</li>
            </ul>
          </div>
          <CheckoutForm lang={lang} unitPrice={TICKET_PRICE_UZS} />
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="container-x py-16">
        <h2 className="text-3xl font-bold">{tr("faq.title")}</h2>
        <div className="mt-8 space-y-3">
          {faqs.map((f) => (
            <details key={f.q} className="card group p-5">
              <summary className="cursor-pointer list-none font-semibold marker:hidden">
                <span className="flex items-center justify-between">
                  {f.q}
                  <span className="text-brand transition group-open:rotate-45">＋</span>
                </span>
              </summary>
              <p className="mt-3 text-sm text-white/60">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <Footer lang={lang} />
    </>
  );
}

function Stat({ big, small }: { big: string; small: string }) {
  return (
    <div className="card p-6 text-center">
      <div className="text-3xl font-black text-brand-light">{big}</div>
      <div className="mt-1 text-sm text-white/55">{small}</div>
    </div>
  );
}
