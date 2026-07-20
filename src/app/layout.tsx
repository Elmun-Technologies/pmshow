import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-sans",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin", "cyrillic"],
  variable: "--font-serif",
  weight: ["500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "PROMOTORS SHOW SAMARKAND 2026 — Biletlar / Билеты",
  description:
    "PROMOTORS SHOW SAMARKAND 2026 — O'zbekistonning eng yirik avto-festivali. 12–13 sentabr. Onlayn bilet sotib oling.",
  keywords: ["promotors show", "samarkand", "avto festival", "bilet", "drift", "car audio", "tuning"],
  openGraph: {
    title: "PROMOTORS SHOW SAMARKAND 2026",
    description: "O'zbekistonning eng yirik avto-festivali. 12–13 sentabr 2026. Onlayn bilet.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0c0c11",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uz" className={`${inter.variable} ${playfair.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
