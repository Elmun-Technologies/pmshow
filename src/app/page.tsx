import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CheckoutForm from "@/components/CheckoutForm";
import Icon, { type IconName } from "@/components/Icon";
import { getLang } from "@/lib/lang-server";
import { translator, formatSom, type Lang } from "@/lib/i18n";
import { TICKET_PRICE_UZS, EVENT } from "@/lib/config";

export default async function Home() {
  const lang = await getLang();
  const tr = translator(lang);
  const dates = lang === "ru" ? EVENT.datesRu : EVENT.datesUz;
  const venue = lang === "ru" ? EVENT.venueRu : EVENT.venueUz;

  const program: { icon: IconName; t: string; d: string }[] = [
    { icon: "car", t: tr("program.exclusive"), d: tr("program.exclusive_d") },
    { icon: "flag", t: tr("program.drift"), d: tr("program.drift_d") },
    { icon: "trophy", t: tr("program.race"), d: tr("program.race_d") },
    { icon: "speaker", t: tr("program.audio"), d: tr("program.audio_d") },
    { icon: "sliders", t: tr("program.tuning"), d: tr("program.tuning_d") },
    { icon: "users", t: tr("program.zones"), d: tr("program.zones_d") },
  ];

  const see: { icon: IconName; t: string }[] = [
    { icon: "car", t: tr("see.salons") },
    { icon: "gear", t: tr("see.parts") },
    { icon: "chart", t: tr("see.chem") },
    { icon: "tire", t: tr("see.tires") },
    { icon: "bolt", t: tr("see.electro") },
    { icon: "wrench", t: tr("see.tuning") },
    { icon: "wrench", t: tr("see.service") },
    { icon: "shield", t: tr("see.insurance") },
    { icon: "megaphone", t: tr("see.media") },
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

      {/* ===================== HERO ===================== */}
      <section className="relative isolate overflow-hidden">
        <div
          className="absolute inset-0 -z-10 bg-cover bg-center"
          style={{ backgroundImage: "url('/images/hero.jpg')" }}
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/85 to-ink/40" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-transparent to-ink/60" />

        <div className="container-x flex min-h-[86vh] flex-col justify-center py-20">
          <div className="max-w-2xl animate-fade-up">
            <div className="eyebrow">{tr("hero.eyebrow")}</div>
            <h1 className="mt-5 font-display text-5xl font-black leading-[0.98] sm:text-6xl lg:text-7xl">
              <span className="block tracking-tight">PROMOTORS</span>
              <span className="block">
                SHOW <span className="italic text-gold">Samarkand</span>
              </span>
            </h1>

            <div className="mt-7 inline-flex items-center gap-2 rounded-lg bg-gold px-5 py-2.5 text-lg font-bold text-ink">
              <Icon name="calendar" size={20} /> {dates}
            </div>

            <p className="mt-6 max-w-xl text-lg text-white/75">{tr("hero.subtitle")}</p>

            <div className="mt-9 flex flex-wrap items-center gap-5">
              <a href="#buy" className="btn btn-primary text-lg">
                <Icon name="ticket" size={20} /> {tr("hero.cta")}
              </a>
              <div className="text-sm text-white/60">
                {tr("hero.price_from")}
                <div className="font-display text-2xl font-black text-white">
                  {formatSom(TICKET_PRICE_UZS)} <span className="text-sm font-medium text-white/50">{tr("common.currency")}</span>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3 text-sm">
              <span className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-black/30 px-3 py-2 backdrop-blur">
                <Icon name="pin" size={16} className="text-gold" /> {venue}
              </span>
              <span className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-black/30 px-3 py-2 backdrop-blur">
                <Icon name="users" size={16} className="text-gold" /> 17 000+
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== ABOUT ===================== */}
      <Section id="about">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <div className="eyebrow">{tr("about.eyebrow")}</div>
            <h2 className="mt-4 font-display text-4xl font-bold leading-tight sm:text-5xl">{tr("about.title")}</h2>
            <p className="mt-6 text-white/70">{tr("about.p1")}</p>
            <p className="mt-4 text-white/70">{tr("about.p2")}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <span className="pill">{tr("about.pill1")}</span>
              <span className="pill">{tr("about.pill2")}</span>
              <span className="pill">{tr("about.pill3")}</span>
              <span className="pill">{tr("about.pill4")}</span>
            </div>
          </div>
          <div className="relative">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/about.jpg" alt="" className="aspect-[4/3] w-full rounded-2xl border border-ink-border object-cover" />
          </div>
        </div>
      </Section>

      {/* ===================== STATS ===================== */}
      <Section>
        <div className="eyebrow">{tr("stats.eyebrow")}</div>
        <h2 className="mt-4 font-display text-3xl font-bold sm:text-4xl">{tr("stats.title")}</h2>
        <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard icon="users" big="17 000+" small={tr("stats.visitors")} />
          <StatCard icon="handshake" big="40+" small={tr("stats.companies")} />
          <StatCard icon="calendar" big="2" small={tr("stats.days")} />
          <StatCard icon="trophy" big="5-й" small={tr("stats.years")} />
        </div>
      </Section>

      {/* ===================== PROGRAM ===================== */}
      <Section id="program">
        <div className="eyebrow">{tr("program.eyebrow")}</div>
        <h2 className="mt-4 font-display text-3xl font-bold sm:text-4xl">{tr("program.title")}</h2>
        <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {program.map((p) => (
            <div key={p.t} className="card p-6 transition hover:border-gold/40">
              <div className="icon-ring h-14 w-14">
                <Icon name={p.icon} size={26} />
              </div>
              <h3 className="mt-4 text-lg font-bold">{p.t}</h3>
              <p className="mt-1.5 text-sm text-white/55">{p.d}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* ===================== WHAT TO SEE ===================== */}
      <Section>
        <div className="eyebrow">{tr("see.eyebrow")}</div>
        <h2 className="mt-4 font-display text-3xl font-bold sm:text-4xl">{tr("see.title")}</h2>
        <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {see.map((s) => (
            <div key={s.t} className="card flex items-center gap-4 p-5 transition hover:border-gold/40">
              <div className="icon-ring h-12 w-12 shrink-0">
                <Icon name={s.icon} size={22} />
              </div>
              <span className="font-semibold">{s.t}</span>
            </div>
          ))}
        </div>
      </Section>

      {/* ===================== GALLERY ===================== */}
      <Section id="gallery">
        <div className="eyebrow">{tr("gallery.eyebrow")}</div>
        <h2 className="mt-4 font-display text-3xl font-bold sm:text-4xl">{tr("gallery.title")}</h2>
        <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={n}
              src={`/images/gallery-${n}.jpg`}
              alt=""
              className="aspect-[4/3] w-full rounded-xl border border-ink-border object-cover"
            />
          ))}
        </div>
        <p className="mt-6 text-center text-sm italic text-white/45">{tr("gallery.caption")}</p>
      </Section>

      {/* ===================== 2025 RESULTS ===================== */}
      <Section>
        <div className="eyebrow">{tr("res.eyebrow")}</div>
        <h2 className="mt-4 font-display text-3xl font-bold sm:text-4xl">{tr("res.title")}</h2>
        <div className="mt-9 grid gap-8 lg:grid-cols-2 lg:items-center">
          <div className="space-y-4">
            <ResultRow big="40+" small={tr("res.companies")} />
            <ResultRow big="15 500+" small={tr("res.visitors")} />
            <ResultRow big="6" small={tr("res.sponsors")} />
            <p className="pt-2 text-sm text-white/55">{tr("res.desc")}</p>
          </div>
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/team-2025.jpg" alt="" className="aspect-[16/10] w-full rounded-2xl border border-ink-border object-cover" />
            <p className="mt-3 text-center text-sm italic text-white/45">{tr("res.caption")}</p>
          </div>
        </div>
      </Section>

      {/* ===================== BUY ===================== */}
      <Section id="buy">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
          <div className="lg:sticky lg:top-24">
            <div className="eyebrow">{tr("nav.buy")}</div>
            <h2 className="mt-4 font-display text-4xl font-bold sm:text-5xl">{tr("buy.title")}</h2>
            <p className="mt-4 max-w-md text-white/70">{tr("buy.subtitle")}</p>
            <ul className="mt-7 space-y-3 text-sm text-white/70">
              {["buy.benefit1", "buy.benefit2", "buy.benefit3"].map((k) => (
                <li key={k} className="flex items-start gap-3">
                  <span className="icon-ring mt-0.5 h-5 w-5 border-[1.5px]"><Icon name="check" size={13} /></span>
                  {tr(k)}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex items-baseline gap-2 rounded-xl border border-gold/30 bg-gold/5 px-5 py-4">
              <span className="text-sm text-white/60">{tr("buy.unit_price")}:</span>
              <span className="font-display text-2xl font-black text-gold">{formatSom(TICKET_PRICE_UZS)}</span>
              <span className="text-sm text-white/60">{tr("common.currency")}</span>
            </div>
          </div>
          <CheckoutForm lang={lang} unitPrice={TICKET_PRICE_UZS} />
        </div>
      </Section>

      {/* ===================== FAQ ===================== */}
      <Section id="faq">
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
      </Section>

      {/* ===================== CONTACTS ===================== */}
      <Section id="contacts">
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
            <ContactRow icon="megaphone" label={tr("contacts.web")}>
              sofexpo.uz · t.me/sofexpo · @sofexpo.uz
            </ContactRow>
            <ContactRow icon="pin" label={tr("contacts.address")}>
              {lang === "ru" ? EVENT.addressRu : EVENT.addressUz}
            </ContactRow>
          </div>
        </div>
      </Section>

      <Footer lang={lang} />
    </>
  );
}

/* ---------- kichik yordamchi komponentlar ---------- */

function Section({ id, children }: { id?: string; children: React.ReactNode }) {
  return (
    <section id={id} className="container-x scroll-mt-20 py-16 sm:py-20">
      {children}
    </section>
  );
}

function StatCard({ icon, big, small }: { icon: IconName; big: string; small: string }) {
  return (
    <div className="card p-7 text-center">
      <div className="icon-ring mx-auto h-14 w-14"><Icon name={icon} size={26} /></div>
      <div className="mt-4 font-display text-4xl font-black text-gold">{big}</div>
      <div className="mt-1.5 text-sm text-white/55">{small}</div>
    </div>
  );
}

function ResultRow({ big, small }: { big: string; small: string }) {
  return (
    <div className="card flex items-center justify-between gap-4 px-6 py-5">
      <span className="font-display text-3xl font-black text-gold">{big}</span>
      <span className="text-right text-sm text-white/60">{small}</span>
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
