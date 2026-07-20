import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CheckoutForm from "@/components/CheckoutForm";
import Countdown from "@/components/Countdown";
import StickyBuyBar from "@/components/StickyBuyBar";
import Icon, { type IconName } from "@/components/Icon";
import { getLang } from "@/lib/lang-server";
import { translator, formatSom } from "@/lib/i18n";
import { TICKET_PRICE_UZS, EVENT } from "@/lib/config";

const EVENT_START = "2026-09-12T10:00:00";

export default async function Home() {
  const lang = await getLang();
  const tr = translator(lang);
  const dates = lang === "ru" ? EVENT.datesRu : EVENT.datesUz;
  const venue = lang === "ru" ? EVENT.venueRu : EVENT.venueUz;

  const highlights: { icon: IconName; t: string }[] = [
    { icon: "flag", t: tr("hl.drift") },
    { icon: "bolt", t: tr("hl.power") },
    { icon: "car", t: tr("hl.cars") },
    { icon: "speaker", t: tr("hl.spl") },
    { icon: "tire", t: tr("hl.moto") },
    { icon: "users", t: tr("hl.family") },
  ];

  const experiences = [
    { img: "/images/exp-drift.jpg", t: tr("exp.drift_t"), d: tr("exp.drift_d") },
    { img: "/images/exp-power.jpg", t: tr("exp.power_t"), d: tr("exp.power_d") },
    { img: "/images/exp-cars.jpg", t: tr("exp.cars_t"), d: tr("exp.cars_d") },
    { img: "/images/exp-creative.jpg", t: tr("exp.creative_t"), d: tr("exp.creative_d") },
  ];

  const includes = ["offer.incl1", "offer.incl2", "offer.incl3", "offer.incl4"];

  const faqs = [
    { q: tr("faq.q1"), a: tr("faq.a1") },
    { q: tr("faq.q2"), a: tr("faq.a2") },
    { q: tr("faq.q3"), a: tr("faq.a3") },
    { q: tr("faq.q4"), a: tr("faq.a4") },
    { q: tr("faq.q5"), a: tr("faq.a5") + EVENT.phone },
  ];

  return (
    <>
      <Header lang={lang} />
      <StickyBuyBar price={TICKET_PRICE_UZS} currency={tr("common.currency")} cta={tr("nav.buy")} priceLabel={tr("offer.price_label")} />

      {/* ===================== HERO ===================== */}
      <section className="relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-cover bg-center" style={{ backgroundImage: "url('/images/hero.jpg')" }} />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/90 to-ink/50" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-transparent to-ink/70" />

        <div className="container-x flex min-h-[92vh] flex-col justify-center py-20">
          <div className="max-w-2xl animate-fade-up">
            <div className="eyebrow">{tr("hero.kicker")}</div>
            <h1 className="mt-5 font-display text-5xl font-black leading-[0.95] sm:text-6xl lg:text-7xl">
              <span className="block tracking-tight">PROMOTORS</span>
              <span className="block">SHOW <span className="italic text-gold">Samarkand</span></span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-white/80">{tr("hero.tagline")}</p>

            {/* CTA */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a href="#buy" className="btn btn-primary text-lg">
                <Icon name="ticket" size={20} /> {tr("hero.cta")}
                <span className="font-semibold opacity-80">· {tr("hero.cta_price")}</span>
              </a>
              <a href="#experience" className="btn btn-ghost text-base">{tr("hero.secondary")}</a>
            </div>

            {/* Trust badges */}
            <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-white/70">
              {[tr("hero.trust1"), tr("hero.trust2"), tr("hero.trust3")].map((t) => (
                <span key={t} className="inline-flex items-center gap-1.5">
                  <Icon name="check" size={15} className="text-gold" /> {t}
                </span>
              ))}
            </div>

            {/* Countdown */}
            <div className="mt-10">
              <div className="mb-2 text-xs font-semibold uppercase tracking-widest text-white/50">{tr("cd.title")}</div>
              <Countdown target={EVENT_START} labels={{ d: tr("cd.d"), h: tr("cd.h"), m: tr("cd.m"), s: tr("cd.s") }} />
            </div>
          </div>
        </div>
      </section>

      {/* ===================== HIGHLIGHTS BAR ===================== */}
      <section className="border-y border-ink-border/60 bg-ink-soft/40">
        <div className="container-x grid grid-cols-2 gap-4 py-8 sm:grid-cols-3 lg:grid-cols-6">
          {highlights.map((h) => (
            <div key={h.t} className="flex flex-col items-center gap-2 text-center">
              <div className="icon-ring h-12 w-12"><Icon name={h.icon} size={22} /></div>
              <span className="text-sm font-semibold text-white/80">{h.t}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ===================== EXPERIENCE ===================== */}
      <section id="experience" className="container-x scroll-mt-20 py-16 sm:py-24">
        <div className="max-w-2xl">
          <div className="eyebrow">{tr("exp.eyebrow")}</div>
          <h2 className="mt-4 font-display text-4xl font-bold leading-tight sm:text-5xl">{tr("exp.title")}</h2>
          <p className="mt-4 text-white/65">{tr("exp.subtitle")}</p>
        </div>

        <div className="mt-12 space-y-12">
          {experiences.map((e, i) => (
            <div key={e.t} className="grid items-center gap-8 lg:grid-cols-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={e.img}
                alt=""
                className={`aspect-[16/10] w-full rounded-2xl border border-ink-border object-cover ${i % 2 === 1 ? "lg:order-2" : ""}`}
              />
              <div className={i % 2 === 1 ? "lg:order-1" : ""}>
                <div className="font-display text-2xl font-black text-gold">0{i + 1}</div>
                <h3 className="mt-2 font-display text-2xl font-bold sm:text-3xl">{e.t}</h3>
                <p className="mt-3 text-white/65">{e.d}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ===================== SOCIAL PROOF ===================== */}
      <section className="border-y border-ink-border/60 bg-ink-soft/30 py-16 sm:py-20">
        <div className="container-x grid items-center gap-10 lg:grid-cols-2">
          <div>
            <div className="eyebrow">{tr("proof.eyebrow")}</div>
            <h2 className="mt-4 font-display text-3xl font-bold leading-tight sm:text-4xl">{tr("proof.title")}</h2>
            <p className="mt-5 text-white/65">{tr("proof.desc")}</p>
            <div className="mt-8 grid grid-cols-2 gap-4">
              <ProofStat big={tr("proof.s1_big")} small={tr("proof.s1_small")} />
              <ProofStat big={tr("proof.s2_big")} small={tr("proof.s2_small")} />
              <ProofStat big={tr("proof.s3_big")} small={tr("proof.s3_small")} />
              <ProofStat big={tr("proof.s4_big")} small={tr("proof.s4_small")} />
            </div>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/team-2025.jpg" alt="" className="aspect-[16/11] w-full rounded-2xl border border-ink-border object-cover" />
        </div>
      </section>

      {/* ===================== GALLERY ===================== */}
      <section id="gallery" className="container-x scroll-mt-20 py-16 sm:py-20">
        <div className="eyebrow">{tr("gallery.eyebrow")}</div>
        <h2 className="mt-4 font-display text-3xl font-bold sm:text-4xl">{tr("gallery.title")}</h2>
        <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={n} src={`/images/gallery-${n}.jpg`} alt="" className="aspect-[4/3] w-full rounded-xl border border-ink-border object-cover" />
          ))}
        </div>
        <p className="mt-6 text-center text-sm italic text-white/45">{tr("gallery.caption")}</p>
      </section>

      {/* ===================== OFFER / BUY ===================== */}
      <section id="buy" className="container-x scroll-mt-20 py-16 sm:py-24">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
          {/* Offer card */}
          <div className="lg:sticky lg:top-24">
            <div className="eyebrow">{tr("offer.eyebrow")}</div>
            <h2 className="mt-4 font-display text-4xl font-bold leading-tight sm:text-5xl">{tr("offer.title")}</h2>
            <p className="mt-4 max-w-md text-white/70">{tr("offer.subtitle")}</p>

            <div className="mt-7 overflow-hidden rounded-2xl border border-gold/30">
              <div className="flex items-center justify-between bg-gradient-to-r from-gold to-gold-dark px-6 py-4 text-ink">
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-widest opacity-75">{tr("offer.price_label")}</div>
                  <div className="font-display text-3xl font-black">
                    {formatSom(TICKET_PRICE_UZS)} <span className="text-base">{tr("common.currency")}</span>
                  </div>
                </div>
                <span className="rounded-full bg-ink/15 px-3 py-1 text-xs font-bold">{tr("offer.badge")}</span>
              </div>
              <div className="space-y-3 bg-ink-card p-6">
                <div className="text-sm font-semibold text-white/70">{tr("offer.incl_title")}</div>
                {includes.map((k) => (
                  <div key={k} className="flex items-start gap-3 text-white/80">
                    <span className="icon-ring mt-0.5 h-5 w-5 border-[1.5px]"><Icon name="check" size={13} /></span>
                    {tr(k)}
                  </div>
                ))}
                <div className="flex flex-wrap gap-x-4 gap-y-1 pt-2 text-xs text-white/50">
                  <span className="inline-flex items-center gap-1"><Icon name="calendar" size={13} className="text-gold" /> {dates}</span>
                  <span className="inline-flex items-center gap-1"><Icon name="pin" size={13} className="text-gold" /> {venue}</span>
                </div>
              </div>
            </div>
          </div>

          <CheckoutForm lang={lang} unitPrice={TICKET_PRICE_UZS} />
        </div>
      </section>

      {/* ===================== FINAL CTA ===================== */}
      <section className="relative isolate overflow-hidden border-y border-gold/25">
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-gold/15 via-ink to-ink" />
        <div className="container-x flex flex-col items-start gap-6 py-14 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-3xl font-bold sm:text-4xl">{tr("final.title")}</h2>
            <p className="mt-2 max-w-lg text-white/65">{tr("final.sub")}</p>
          </div>
          <a href="#buy" className="btn btn-primary shrink-0 text-lg">
            <Icon name="ticket" size={20} /> {tr("final.btn")} · {formatSom(TICKET_PRICE_UZS)}
          </a>
        </div>
      </section>

      {/* ===================== FAQ ===================== */}
      <section id="faq" className="container-x scroll-mt-20 py-16 sm:py-20">
        <div className="eyebrow">{tr("faq.eyebrow")}</div>
        <h2 className="mt-4 font-display text-3xl font-bold sm:text-4xl">{tr("faq.title")}</h2>
        <div className="mt-8 space-y-3">
          {faqs.map((f) => (
            <details key={f.q} className="card group p-5">
              <summary className="flex cursor-pointer list-none items-center justify-between font-semibold marker:hidden">
                {f.q}
                <span className="text-gold transition group-open:rotate-45">＋</span>
              </summary>
              <p className="mt-3 text-sm text-white/60">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* ===================== CONTACTS ===================== */}
      <section id="contacts" className="container-x scroll-mt-20 pb-8">
        <div className="eyebrow">{tr("contacts.eyebrow")}</div>
        <h2 className="mt-4 font-display text-3xl font-bold sm:text-4xl">{tr("contacts.title")}</h2>
        <div className="mt-9 grid gap-8 lg:grid-cols-2 lg:items-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/venue.jpg" alt="" className="aspect-[16/10] w-full rounded-2xl border border-ink-border object-cover" />
          <div className="space-y-6">
            <ContactRow icon="phone" label={tr("contacts.phone")}>
              <a href={EVENT.phoneHref} className="hover:text-gold">{EVENT.phone}</a>
              {"  ·  "}
              <a href={EVENT.phone2Href} className="hover:text-gold">{EVENT.phone2}</a>
            </ContactRow>
            <ContactRow icon="mail" label={tr("contacts.email")}>
              <a href={`mailto:${EVENT.email}`} className="hover:text-gold">{EVENT.email}</a>
            </ContactRow>
            <ContactRow icon="megaphone" label={tr("contacts.web")}>sofexpo.uz · t.me/sofexpo · @sofexpo.uz</ContactRow>
            <ContactRow icon="pin" label={tr("contacts.address")}>
              {lang === "ru" ? EVENT.addressRu : EVENT.addressUz}
            </ContactRow>
          </div>
        </div>
      </section>

      <Footer lang={lang} />
      <div className="h-16 no-print sm:hidden" />
    </>
  );
}

/* ---------- yordamchi komponentlar ---------- */

function ProofStat({ big, small }: { big: string; small: string }) {
  return (
    <div className="card p-5">
      <div className="font-display text-3xl font-black text-gold">{big}</div>
      <div className="mt-1 text-sm text-white/55">{small}</div>
    </div>
  );
}

function ContactRow({ icon, label, children }: { icon: IconName; label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-start gap-4">
      <div className="icon-ring h-11 w-11 shrink-0"><Icon name={icon} size={20} /></div>
      <div>
        <div className="text-xs uppercase tracking-wide text-gold">{label}</div>
        <div className="mt-1 text-white/80">{children}</div>
      </div>
    </div>
  );
}
