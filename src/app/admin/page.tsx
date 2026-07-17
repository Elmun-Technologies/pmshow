import Link from "next/link";
import AdminLogin from "@/components/AdminLogin";
import AdminBar from "@/components/AdminBar";
import { isAdmin } from "@/lib/admin";
import { listOrders, stats } from "@/lib/orders";
import { formatSom } from "@/lib/i18n";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  if (!(await isAdmin())) return <AdminLogin />;

  const s = await stats();
  const orders = await listOrders(500);

  return (
    <main className="container-x py-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black">Admin panel</h1>
          <p className="text-sm text-white/50">PROMOTORS SHOW — buyurtmalar</p>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/admin/scan" className="btn btn-primary px-4 py-2 text-sm">📷 QR skaner</Link>
          <AdminBar />
        </div>
      </div>

      {/* Stats */}
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <StatCard label="To'langan buyurtma" value={String(s.orders_paid)} />
        <StatCard label="Kutilayotgan" value={String(s.orders_pending)} />
        <StatCard label="Sotilgan bilet" value={String(s.tickets_sold)} />
        <StatCard label="Ishlatilgan" value={String(s.tickets_used)} />
        <StatCard label="Tushum (so'm)" value={formatSom(s.revenue)} accent />
      </div>

      {/* Orders table */}
      <div className="card mt-8 overflow-x-auto">
        <table className="w-full min-w-[720px] text-sm">
          <thead className="border-b border-ink-border text-left text-white/50">
            <tr>
              <th className="px-4 py-3">Buyurtma</th>
              <th className="px-4 py-3">Xaridor</th>
              <th className="px-4 py-3">Telefon</th>
              <th className="px-4 py-3">Soni</th>
              <th className="px-4 py-3">Summa</th>
              <th className="px-4 py-3">Holat</th>
              <th className="px-4 py-3">To'lov</th>
              <th className="px-4 py-3">Sana</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o.id} className="border-b border-ink-border/50 hover:bg-white/[0.02]">
                <td className="px-4 py-3 font-mono font-semibold">
                  <Link href={`/order/${o.id}`} className="hover:text-brand-light">{o.id}</Link>
                </td>
                <td className="px-4 py-3">{o.buyer_name}</td>
                <td className="px-4 py-3 text-white/60">{o.phone}</td>
                <td className="px-4 py-3">{o.quantity}</td>
                <td className="px-4 py-3">{formatSom(o.amount)}</td>
                <td className="px-4 py-3"><Status s={o.status} /></td>
                <td className="px-4 py-3 text-white/50">{o.provider ?? "—"}</td>
                <td className="px-4 py-3 text-white/50">{new Date(o.created_at).toLocaleString("ru-RU")}</td>
              </tr>
            ))}
            {orders.length === 0 && (
              <tr>
                <td colSpan={8} className="px-4 py-10 text-center text-white/40">Hozircha buyurtmalar yo&apos;q</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </main>
  );
}

function StatCard({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <div className="card p-5">
      <div className="text-xs uppercase tracking-wide text-white/40">{label}</div>
      <div className={`mt-1 text-2xl font-black ${accent ? "text-brand-light" : ""}`}>{value}</div>
    </div>
  );
}

function Status({ s }: { s: string }) {
  const map: Record<string, string> = {
    paid: "bg-green-500/15 text-green-400",
    pending: "bg-yellow-500/15 text-yellow-300",
    canceled: "bg-brand/15 text-brand-light",
  };
  return <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${map[s] ?? ""}`}>{s}</span>;
}
