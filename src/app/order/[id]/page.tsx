import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PaymentButtons from "@/components/PaymentButtons";
import OrderPoller from "@/components/OrderPoller";
import PrintButton from "@/components/PrintButton";
import { getLang } from "@/lib/lang-server";
import { translator, formatSom } from "@/lib/i18n";
import { getOrder, getTickets } from "@/lib/orders";
import { qrDataUrl } from "@/lib/qr";
import { paymeCheckoutUrl } from "@/lib/payme";
import { clickCheckoutUrl } from "@/lib/click";
import { payme, click, ALLOW_MOCK_PAYMENT, EVENT } from "@/lib/config";

export const dynamic = "force-dynamic";

export default async function OrderPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const lang = await getLang();
  const tr = translator(lang);
  const order = await getOrder(id);
  if (!order) notFound();

  const paid = order.status === "paid";
  const tickets = paid ? await getTickets(order.id) : [];
  const qrs = await Promise.all(tickets.map((t) => qrDataUrl(t.code)));

  const paymeUrl = payme.configured ? paymeCheckoutUrl(order.id, order.amount, lang) : null;
  const clickUrl = click.configured ? clickCheckoutUrl(order.id, order.amount) : null;
  const allowMock = ALLOW_MOCK_PAYMENT && !payme.configured && !click.configured;
  const dates = lang === "ru" ? EVENT.datesRu : EVENT.datesUz;

  return (
    <>
      <div className="no-print">
        <Header lang={lang} />
      </div>

      <OrderPoller orderId={order.id} active={!paid && order.status !== "canceled"} />

      <main className="container-x max-w-3xl py-12">
        <Link href="/" className="text-sm text-white/50 hover:text-white no-print">← {tr("common.home")}</Link>

        <div className="mt-4 flex items-center justify-between gap-4">
          <div>
            <div className="text-xs uppercase tracking-widest text-gold">{tr("pay.order_no")}</div>
            <div className="font-display text-2xl font-black">{order.id}</div>
          </div>
          <StatusBadge status={order.status} lang={lang} />
        </div>

        {/* Order summary */}
        <div className="card mt-6 grid gap-3 p-6 sm:grid-cols-3">
          <Info label={tr("order.buyer")} value={order.buyer_name} />
          <Info label={tr("order.qty")} value={`${order.quantity} ${tr("common.each")}`} />
          <Info label={tr("order.amount")} value={`${formatSom(order.amount)} ${tr("common.currency")}`} />
        </div>

        {/* Pending → payment */}
        {order.status === "pending" && (
          <div className="card mt-6 p-6">
            <h2 className="text-lg font-bold">{tr("order.pending")}</h2>
            <p className="mt-1 text-sm text-white/60">{tr("order.pending_desc")}</p>
            <PaymentButtons
              lang={lang}
              orderId={order.id}
              paymeUrl={paymeUrl}
              clickUrl={clickUrl}
              allowMock={allowMock}
            />
          </div>
        )}

        {order.status === "canceled" && (
          <div className="card mt-6 border-brand/40 p-6">
            <h2 className="text-lg font-bold text-brand-light">{tr("order.canceled")}</h2>
          </div>
        )}

        {/* Paid → tickets */}
        {paid && (
          <div className="mt-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-green-400">{tr("order.paid")}</h2>
                <p className="text-sm text-white/60">{tr("order.paid_desc")}</p>
              </div>
              <PrintButton label={tr("order.print")} />
            </div>

            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              {tickets.map((ticket, i) => (
                <div key={ticket.id} className="card print-clean overflow-hidden">
                  <div className="flex items-center justify-between bg-gradient-to-r from-gold to-gold-dark px-5 py-3 text-ink">
                    <div>
                      <div className="text-[10px] font-semibold uppercase tracking-widest opacity-75">E-TICKET</div>
                      <div className="font-display text-sm font-black">PROMOTORS SHOW 2026</div>
                    </div>
                    <div className="text-right text-xs">
                      <div className="opacity-75">{tr("order.ticket")}</div>
                      <div className="font-bold">{ticket.seq}/{order.quantity}</div>
                    </div>
                  </div>
                  <div className="grid place-items-center gap-3 p-5">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={qrs[i]} alt={ticket.code} width={200} height={200} className="rounded-lg" />
                    <div className="text-center">
                      <div className="font-mono text-sm font-bold tracking-wider">{ticket.code}</div>
                      <div className="mt-1 text-xs text-white/45">{dates} · {lang === "ru" ? EVENT.venueRu : EVENT.venueUz}</div>
                      <div className={`mt-2 inline-block rounded-full px-3 py-0.5 text-xs font-semibold ${ticket.status === "used" ? "bg-white/10 text-white/50" : "bg-green-500/15 text-green-400"}`}>
                        {ticket.status === "used" ? tr("order.ticket_used") : tr("order.ticket_valid")}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      <div className="no-print">
        <Footer lang={lang} />
      </div>
    </>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-xs uppercase tracking-wide text-white/40">{label}</div>
      <div className="mt-0.5 font-semibold">{value}</div>
    </div>
  );
}

function StatusBadge({ status, lang }: { status: string; lang: "uz" | "ru" }) {
  const tr = translator(lang);
  const map: Record<string, { text: string; cls: string }> = {
    pending: { text: tr("order.pending"), cls: "bg-yellow-500/15 text-yellow-300" },
    paid: { text: tr("order.paid"), cls: "bg-green-500/15 text-green-400" },
    canceled: { text: tr("order.canceled"), cls: "bg-brand/15 text-brand-light" },
  };
  const s = map[status] ?? map.pending;
  return <span className={`rounded-full px-4 py-1.5 text-sm font-semibold ${s.cls}`}>{s.text}</span>;
}
