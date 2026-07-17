import "server-only";
import postgres from "postgres";
import { DATABASE_URL } from "./config";

/**
 * Postgres ulanishi (postgres.js). Vercel/Neon/Supabase/har qanday Postgres bilan
 * ishlaydi. Ulanish satri DATABASE_URL yoki POSTGRES_URL orqali beriladi.
 *
 * Barcha jadval sxemasi shu faylda (migratsiya). Ilova birinchi so'rovda avtomatik
 * jadvallarni yaratadi.
 */

let _sql: ReturnType<typeof postgres> | null = null;

export function sql(): ReturnType<typeof postgres> {
  if (_sql) return _sql;
  if (!DATABASE_URL) {
    throw new Error(
      "DATABASE_URL o'rnatilmagan. Postgres ulanish satrini (Vercel Postgres/Neon/Supabase) qo'shing.",
    );
  }
  _sql = postgres(DATABASE_URL, {
    // Serverless muhitda ulanishlarni kam ushlab turamiz.
    max: Number(process.env.PG_POOL_MAX ?? 5),
    idle_timeout: 20,
    connect_timeout: 15,
    prepare: false, // pgbouncer (pooled) rejimga moslik uchun
    ssl: sslOption(DATABASE_URL),
    types: {
      // BIGINT (int8) ni JS number sifatida qaytaramiz (qiymatlar xavfsiz oraliqda).
      bigint: {
        to: 20,
        from: [20],
        serialize: (x: number) => String(x),
        parse: (x: string) => Number(x),
      },
    },
  });
  return _sql;
}

function sslOption(url: string): "require" | false {
  // Mahalliy ulanish uchun SSL kerak emas; bulut Postgres uchun kerak.
  if (/localhost|127\.0\.0\.1/.test(url)) return false;
  if (/[?&]sslmode=disable/.test(url)) return false;
  return "require";
}

let _migrated: Promise<void> | null = null;

/** Jadvallarni yaratadi (bir marta). Har bir DB amalidan oldin chaqiriladi. */
export function ready(): Promise<void> {
  if (_migrated) return _migrated;
  _migrated = migrate();
  return _migrated;
}

async function migrate(): Promise<void> {
  const s = sql();
  // Advisory lock — serverless muhitda bir nechta instans bir vaqtda migratsiya
  // qilishining oldini oladi (barchasi navbat bilan bajaradi).
  await s.begin(async (tx) => {
    await tx`SELECT pg_advisory_xact_lock(918273645)`;
    await tx.unsafe(`
    CREATE TABLE IF NOT EXISTS orders (
      id            TEXT PRIMARY KEY,
      buyer_name    TEXT NOT NULL,
      phone         TEXT NOT NULL,
      email         TEXT,
      quantity      INTEGER NOT NULL,
      unit_price    BIGINT NOT NULL,
      amount        BIGINT NOT NULL,
      currency      TEXT NOT NULL DEFAULT 'UZS',
      status        TEXT NOT NULL DEFAULT 'pending',
      provider      TEXT,
      provider_txn  TEXT,
      created_at    BIGINT NOT NULL,
      paid_at       BIGINT
    );

    CREATE TABLE IF NOT EXISTS tickets (
      id         TEXT PRIMARY KEY,
      order_id   TEXT NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
      code       TEXT NOT NULL UNIQUE,
      seq        INTEGER NOT NULL,
      status     TEXT NOT NULL DEFAULT 'valid',
      used_at    BIGINT
    );

    CREATE TABLE IF NOT EXISTS payme_transactions (
      paycom_id    TEXT PRIMARY KEY,
      order_id     TEXT NOT NULL REFERENCES orders(id),
      amount       BIGINT NOT NULL,
      state        INTEGER NOT NULL,
      reason       INTEGER,
      create_time  BIGINT NOT NULL,
      perform_time BIGINT NOT NULL DEFAULT 0,
      cancel_time  BIGINT NOT NULL DEFAULT 0
    );

    CREATE INDEX IF NOT EXISTS idx_tickets_order ON tickets(order_id);
    CREATE INDEX IF NOT EXISTS idx_payme_order ON payme_transactions(order_id);
    CREATE INDEX IF NOT EXISTS idx_orders_created ON orders(created_at DESC);
    `);
  });
}
