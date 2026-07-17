import "server-only";
import path from "node:path";
import fs from "node:fs";
import Database from "better-sqlite3";

/**
 * Mahalliy SQLite bazasi. Bitta fayl — `data/pmshow.db`.
 * Payme/Click webhook'lari va admin panel shu bazada ishlaydi.
 * Keyinchalik Postgres/Supabase'ga ko'chirish uchun barcha SQL shu faylda saqlangan.
 */

const DATA_DIR = path.join(process.cwd(), "data");
const DB_PATH = process.env.DATABASE_FILE ?? path.join(DATA_DIR, "pmshow.db");

let _db: Database.Database | null = null;

export function db(): Database.Database {
  if (_db) return _db;
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });

  const database = new Database(DB_PATH);
  database.pragma("journal_mode = WAL");
  database.pragma("foreign_keys = ON");
  migrate(database);
  _db = database;
  return database;
}

function migrate(d: Database.Database) {
  d.exec(`
    CREATE TABLE IF NOT EXISTS orders (
      id            TEXT PRIMARY KEY,
      buyer_name    TEXT NOT NULL,
      phone         TEXT NOT NULL,
      email         TEXT,
      quantity      INTEGER NOT NULL,
      unit_price    INTEGER NOT NULL,       -- so'mda
      amount        INTEGER NOT NULL,       -- jami so'mda
      currency      TEXT NOT NULL DEFAULT 'UZS',
      status        TEXT NOT NULL DEFAULT 'pending', -- pending | paid | canceled
      provider      TEXT,                   -- payme | click | mock
      provider_txn  TEXT,
      created_at    INTEGER NOT NULL,
      paid_at       INTEGER
    );

    CREATE TABLE IF NOT EXISTS tickets (
      id         TEXT PRIMARY KEY,
      order_id   TEXT NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
      code       TEXT NOT NULL UNIQUE,       -- QR ichidagi noyob kod
      seq        INTEGER NOT NULL,           -- buyurtma ichidagi tartib raqami
      status     TEXT NOT NULL DEFAULT 'valid', -- valid | used
      used_at    INTEGER
    );

    CREATE TABLE IF NOT EXISTS payme_transactions (
      paycom_id   TEXT PRIMARY KEY,          -- Payme transaction id
      order_id    TEXT NOT NULL REFERENCES orders(id),
      amount      INTEGER NOT NULL,          -- tiyinda
      state       INTEGER NOT NULL,          -- 1 created, 2 performed, -1/-2 canceled
      reason      INTEGER,
      create_time INTEGER NOT NULL,
      perform_time INTEGER NOT NULL DEFAULT 0,
      cancel_time  INTEGER NOT NULL DEFAULT 0
    );

    CREATE INDEX IF NOT EXISTS idx_tickets_order ON tickets(order_id);
    CREATE INDEX IF NOT EXISTS idx_payme_order ON payme_transactions(order_id);
    CREATE INDEX IF NOT EXISTS idx_orders_created ON orders(created_at DESC);
  `);
}
