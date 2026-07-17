"use client";

import { useRouter } from "next/navigation";

export default function AdminBar() {
  const router = useRouter();
  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.refresh();
  }
  return (
    <button onClick={logout} className="btn btn-outline px-4 py-2 text-sm">
      Chiqish
    </button>
  );
}
