import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PROMOTORS SHOW SAMARKAND 2026 — Biletlar",
  description:
    "PROMOTORS SHOW SAMARKAND 2026 — avtomobil sanoati ko'rgazmasi va festivali. 7–9 avgust. Onlayn bilet sotib oling.",
  keywords: ["promotors show", "samarkand", "avto festival", "bilet", "drift", "car audio", "tuning"],
  openGraph: {
    title: "PROMOTORS SHOW SAMARKAND 2026",
    description: "Avtomobil sanoati ko'rgazmasi va festivali. 7–9 avgust 2026. Onlayn bilet.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0f",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uz">
      <body className="antialiased font-sans">{children}</body>
    </html>
  );
}
