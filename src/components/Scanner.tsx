"use client";

import { useEffect, useRef, useState } from "react";

type Result = {
  result: string;
  ticket?: { code: string; seq: number; status: string };
  order?: { id: string; buyer_name: string; quantity: number; status: string };
} | null;

const LABELS: Record<string, { text: string; cls: string }> = {
  ok: { text: "✅ Kirishga RUXSAT — bilet tasdiqlandi", cls: "bg-green-500/20 text-green-300 border-green-500/40" },
  valid: { text: "✅ Bilet yaroqli (hali ishlatilmagan)", cls: "bg-green-500/20 text-green-300 border-green-500/40" },
  already_used: { text: "⛔ Bu bilet ALLAQACHON ishlatilgan", cls: "bg-brand/20 text-brand-light border-brand/40" },
  not_paid: { text: "⛔ Buyurtma to'lanmagan", cls: "bg-yellow-500/20 text-yellow-300 border-yellow-500/40" },
  not_found: { text: "❓ Bilet topilmadi", cls: "bg-white/10 text-white/60 border-ink-border" },
};

export default function Scanner() {
  const [code, setCode] = useState("");
  const [res, setRes] = useState<Result>(null);
  const [busy, setBusy] = useState(false);
  const [camOn, setCamOn] = useState(false);
  const [camError, setCamError] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const lastScan = useRef<{ code: string; at: number }>({ code: "", at: 0 });

  async function verify(value: string, mode: "check" | "use") {
    const c = value.trim();
    if (!c) return;
    setBusy(true);
    try {
      const r = await fetch("/api/admin/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: c, mode }),
      });
      const data = await r.json();
      setRes(data);
    } catch {
      setRes({ result: "not_found" });
    } finally {
      setBusy(false);
    }
  }

  // Kamera orqali skanerlash (Chromium BarcodeDetector)
  useEffect(() => {
    if (!camOn) return;
    let stop = false;
    // @ts-expect-error — BarcodeDetector barcha brauzerlarda mavjud emas
    const Detector = typeof window !== "undefined" ? window.BarcodeDetector : undefined;
    if (!Detector) {
      setCamError("Bu brauzer kamera-skanerni qo'llab-quvvatlamaydi. Kodni qo'lda kiriting.");
      setCamOn(false);
      return;
    }
    const detector = new Detector({ formats: ["qr_code"] });

    (async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } });
        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          await videoRef.current.play();
        }
        const tick = async () => {
          if (stop || !videoRef.current) return;
          try {
            const codes = await detector.detect(videoRef.current);
            if (codes.length > 0) {
              const value = codes[0].rawValue as string;
              const now = Date.now();
              if (value && (value !== lastScan.current.code || now - lastScan.current.at > 3000)) {
                lastScan.current = { code: value, at: now };
                setCode(value);
                verify(value, "use");
              }
            }
          } catch {
            /* ignore frame errors */
          }
          if (!stop) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      } catch {
        setCamError("Kameraga ruxsat berilmadi.");
        setCamOn(false);
      }
    })();

    return () => {
      stop = true;
      streamRef.current?.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    };
  }, [camOn]);

  const label = res ? LABELS[res.result] ?? LABELS.not_found : null;

  return (
    <div className="mx-auto max-w-md">
      {/* Camera */}
      <div className="card overflow-hidden">
        {camOn ? (
          <video ref={videoRef} className="aspect-square w-full bg-black object-cover" muted playsInline />
        ) : (
          <button onClick={() => { setCamError(null); setCamOn(true); }} className="grid aspect-square w-full place-items-center bg-black/40 text-white/60 hover:bg-black/20">
            <span className="text-center">
              <span className="block text-5xl">📷</span>
              <span className="mt-2 block text-sm">Kamerani yoqish</span>
            </span>
          </button>
        )}
      </div>
      {camOn && (
        <button onClick={() => setCamOn(false)} className="btn btn-outline mt-2 w-full text-sm">Kamerani o&apos;chirish</button>
      )}
      {camError && <p className="mt-2 text-sm text-yellow-300">{camError}</p>}

      {/* Manual entry */}
      <div className="card mt-4 p-5">
        <div className="text-sm font-semibold text-white/70">Yoki kodni qo&apos;lda kiriting</div>
        <input
          className="input mt-2 font-mono"
          placeholder="TK-XXXXXXXX"
          value={code}
          onChange={(e) => setCode(e.target.value.toUpperCase())}
          onKeyDown={(e) => e.key === "Enter" && verify(code, "use")}
        />
        <div className="mt-3 grid grid-cols-2 gap-3">
          <button disabled={busy} onClick={() => verify(code, "check")} className="btn btn-outline disabled:opacity-60">
            Tekshirish
          </button>
          <button disabled={busy} onClick={() => verify(code, "use")} className="btn btn-primary disabled:opacity-60">
            Kiritish ✓
          </button>
        </div>
      </div>

      {/* Result */}
      {res && label && (
        <div className={`mt-4 rounded-2xl border p-5 text-center ${label.cls}`}>
          <div className="text-lg font-bold">{label.text}</div>
          {res.ticket && (
            <div className="mt-2 font-mono text-sm opacity-80">{res.ticket.code} · {res.ticket.seq}-bilet</div>
          )}
          {res.order && (
            <div className="mt-1 text-sm opacity-80">{res.order.buyer_name} · {res.order.id}</div>
          )}
        </div>
      )}
    </div>
  );
}
