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
  edition: "5",
  datesUz: "12–13 sentabr, 2026",
  datesRu: "12–13 сентября 2026",
  venueUz: "SOF EXPO Samarqand",
  venueRu: "SOF EXPO Самарканд",
  addressUz: "Samarqand viloyati, Jomboy tumani, Dehqonobod MFY, M-39 trassasi",
  addressRu: "Самаркандская обл., Джамбайский р-н, МФЙ Дехконобод, трасса М-39",
  mapUrl: "https://goo.gl/maps/MgkcGH6tzUUquCFo7",
  telegram: "https://t.me/sofexpo",
  instagram: "https://www.instagram.com/sofexpo.uz/",
  web: "https://sofexpo.uz",
  phone: "+998 55 704 0 705",
  phoneHref: "tel:+998557040705",
  phone2: "+998 88 399 07 05",
  phone2Href: "tel:+998883990705",
  email: "info@sofexpo.uz",
};
