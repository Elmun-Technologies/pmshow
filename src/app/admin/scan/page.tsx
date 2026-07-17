import Link from "next/link";
import AdminLogin from "@/components/AdminLogin";
import Scanner from "@/components/Scanner";
import { isAdmin } from "@/lib/admin";

export const dynamic = "force-dynamic";

export default async function ScanPage() {
  if (!(await isAdmin())) return <AdminLogin />;

  return (
    <main className="container-x py-8">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black">QR skaner</h1>
          <p className="text-sm text-white/50">Kirishda biletlarni tekshirish</p>
        </div>
        <Link href="/admin" className="btn btn-outline px-4 py-2 text-sm">← Admin</Link>
      </div>
      <Scanner />
    </main>
  );
}
