import "server-only";
import { db } from "./db";
import { newOrderId, newTicketCode, newTicketId } from "./ids";
import { TICKET_PRICE_UZS } from "./config";

export type OrderStatus = "pending" | "paid" | "canceled";

export interface Order {
  id: string;
  buyer_name: string;
  phone: string;
  email: string | null;
  quantity: number;
  unit_price: number;
  amount: number;
  currency: string;
  status: OrderStatus;
  provider: string | null;
  provider_txn: string | null;
  created_at: number;
  paid_at: number | null;
}

export interface Ticket {
  id: string;
  order_id: string;
  code: string;
  seq: number;
  status: "valid" | "used";
  used_at: number | null;
}

export function createOrder(input: {
  buyer_name: string;
  phone: string;
  email?: string | null;
  quantity: number;
}): Order {
  const id = newOrderId();
  const unit = TICKET_PRICE_UZS;
  const amount = unit * input.quantity;
  const now = Date.now();
  db()
    .prepare(
      `INSERT INTO orders (id, buyer_name, phone, email, quantity, unit_price, amount, currency, status, created_at)
       VALUES (@id, @buyer_name, @phone, @email, @quantity, @unit_price, @amount, 'UZS', 'pending', @created_at)`,
    )
    .run({
      id,
      buyer_name: input.buyer_name,
      phone: input.phone,
      email: input.email ?? null,
      quantity: input.quantity,
      unit_price: unit,
      amount,
      created_at: now,
    });
  return getOrder(id)!;
}

export function getOrder(id: string): Order | null {
  const row = db().prepare(`SELECT * FROM orders WHERE id = ?`).get(id) as Order | undefined;
  return row ?? null;
}

export function listOrders(limit = 200): Order[] {
  return db()
    .prepare(`SELECT * FROM orders ORDER BY created_at DESC LIMIT ?`)
    .all(limit) as Order[];
}

export function getTickets(orderId: string): Ticket[] {
  return db()
    .prepare(`SELECT * FROM tickets WHERE order_id = ? ORDER BY seq ASC`)
    .all(orderId) as Ticket[];
}

export function getTicketByCode(code: string): Ticket | null {
  const row = db().prepare(`SELECT * FROM tickets WHERE code = ?`).get(code) as Ticket | undefined;
  return row ?? null;
}

/**
 * Buyurtmani to'langan deb belgilash va biletlarni yaratish (idempotent).
 * Payme/Click/mock to'lov tasdiqlangach chaqiriladi.
 */
export function markOrderPaid(orderId: string, provider: string, providerTxn?: string): Order | null {
  const database = db();
  const tx = database.transaction((oid: string) => {
    const order = getOrder(oid);
    if (!order) return null;
    if (order.status !== "paid") {
      database
        .prepare(`UPDATE orders SET status='paid', provider=?, provider_txn=?, paid_at=? WHERE id=?`)
        .run(provider, providerTxn ?? null, Date.now(), oid);
    }
    // Biletlar hali yaratilmagan bo'lsa — yarat
    const existing = database
      .prepare(`SELECT COUNT(*) AS c FROM tickets WHERE order_id = ?`)
      .get(oid) as { c: number };
    if (existing.c === 0) {
      const insert = database.prepare(
        `INSERT INTO tickets (id, order_id, code, seq, status) VALUES (?, ?, ?, ?, 'valid')`,
      );
      for (let i = 1; i <= order.quantity; i++) {
        insert.run(newTicketId(), oid, newTicketCode(), i);
      }
    }
    return getOrder(oid);
  });
  return tx(orderId);
}

export function cancelOrder(orderId: string): void {
  db().prepare(`UPDATE orders SET status='canceled' WHERE id=? AND status!='paid'`).run(orderId);
}

/** Biletni kirishda "ishlatilgan" deb belgilash. */
export function useTicket(code: string): { ok: boolean; reason?: string; ticket?: Ticket; order?: Order } {
  const ticket = getTicketByCode(code);
  if (!ticket) return { ok: false, reason: "not_found" };
  const order = getOrder(ticket.order_id);
  if (!order || order.status !== "paid") return { ok: false, reason: "not_paid", ticket, order: order ?? undefined };
  if (ticket.status === "used") return { ok: false, reason: "already_used", ticket, order };
  db().prepare(`UPDATE tickets SET status='used', used_at=? WHERE id=?`).run(Date.now(), ticket.id);
  return { ok: true, ticket: { ...ticket, status: "used", used_at: Date.now() }, order };
}

export interface Stats {
  orders_paid: number;
  orders_pending: number;
  tickets_sold: number;
  tickets_used: number;
  revenue: number;
}

export function stats(): Stats {
  const d = db();
  const paid = (d.prepare(`SELECT COUNT(*) c FROM orders WHERE status='paid'`).get() as { c: number }).c;
  const pending = (d.prepare(`SELECT COUNT(*) c FROM orders WHERE status='pending'`).get() as { c: number }).c;
  const sold = (d.prepare(`SELECT COUNT(*) c FROM tickets`).get() as { c: number }).c;
  const used = (d.prepare(`SELECT COUNT(*) c FROM tickets WHERE status='used'`).get() as { c: number }).c;
  const revenue = (d.prepare(`SELECT COALESCE(SUM(amount),0) s FROM orders WHERE status='paid'`).get() as { s: number }).s;
  return { orders_paid: paid, orders_pending: pending, tickets_sold: sold, tickets_used: used, revenue };
}
