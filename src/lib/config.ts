/**
 * Markazlashgan konfiguratsiya. Barcha muhit o'zgaruvchilari shu yerda o'qiladi.
 */

/** Postgres ulanish satri. Vercel Postgres → POSTGRES_URL, Neon/Supabase → DATABASE_URL. */
export const DATABASE_URL =
  process.env.DATABASE_URL ??
  process.env.POSTGRES_URL ??
  process.env.POSTGRES_PRISMA_URL ??
  "";

export const TICKET_PRICE_UZS = Number(process.env.TICKET_PRICE_UZS ?? 120000);

/** Payme summani tiyinda kutadi (1 so'm = 100 tiyin). */
export const TICKET_PRICE_TIYIN = TICKET_PRICE_UZS * 100;

export const APP_URL = (process.env.APP_URL ?? "http://localhost:3000").replace(/\/$/, "");

export const TICKET_SECRET = process.env.TICKET_SECRET ?? "dev-insecure-secret-change-me";

export const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD ?? "admin";

export const payme = {
  merchantId: process.env.PAYME_MERCHANT_ID ?? "",
  key: process.env.PAYME_KEY ?? "",
  testKey: process.env.PAYME_TEST_KEY ?? "",
  checkoutUrl: (process.env.PAYME_CHECKOUT_URL ?? "https://checkout.paycom.uz").replace(/\/$/, ""),
  get configured() {
    return Boolean(this.merchantId && this.key);
  },
};

export const click = {
  merchantId: process.env.CLICK_MERCHANT_ID ?? "",
  serviceId: process.env.CLICK_SERVICE_ID ?? "",
  secretKey: process.env.CLICK_SECRET_KEY ?? "",
  merchantUserId: process.env.CLICK_MERCHANT_USER_ID ?? "",
  get configured() {
    return Boolean(this.serviceId && this.secretKey && this.merchantId);
  },
};

/** Haqiqiy to'lov kalitlari bo'lmaganda test to'loviga ruxsat berilsinmi? */
export const ALLOW_MOCK_PAYMENT =
  process.env.ALLOW_MOCK_PAYMENT === "1" || process.env.NODE_ENV !== "production";

export const EVENT = {
  name: "PROMOTORS SHOW SAMARKAND 2026",
  datesUz: "7–9 avgust, 2026",
  datesRu: "7–9 августа, 2026",
  venueUz: "SOF EXPO Samarqand",
  venueRu: "SOF EXPO Самарканд",
  telegram: "https://t.me/promotorsshow",
  instagram: "https://www.instagram.com/promotorsshow/",
  phone: "+998 55 705 0 705",
  phoneHref: "tel:+998557050705",
};
