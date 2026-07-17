"use client";

export default function PrintButton({ label }: { label: string }) {
  return (
    <button onClick={() => window.print()} className="btn btn-outline text-sm no-print">
      🖨️ {label}
    </button>
  );
}
