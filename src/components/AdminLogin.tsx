"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLogin() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(false);
    setLoading(true);
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    if (res.ok) router.refresh();
    else {
      setError(true);
      setLoading(false);
    }
  }

  return (
    <div className="grid min-h-screen place-items-center px-4">
      <form onSubmit={submit} className="card w-full max-w-sm p-8">
        <div className="text-center">
          <div className="mx-auto grid h-12 w-12 place-items-center rounded-xl border border-gold/50 font-display font-black text-gold">PS</div>
          <h1 className="mt-4 font-display text-xl font-bold">Admin panel</h1>
          <p className="mt-1 text-sm text-white/50">Parolni kiriting</p>
        </div>
        <input
          type="password"
          className="input mt-6"
          placeholder="Parol"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoFocus
        />
        {error && <p className="mt-2 text-sm text-brand-light">Parol noto&apos;g&apos;ri</p>}
        <button disabled={loading} className="btn btn-primary mt-4 w-full disabled:opacity-60">
          {loading ? "..." : "Kirish"}
        </button>
      </form>
    </div>
  );
}
