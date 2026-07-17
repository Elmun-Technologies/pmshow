import "server-only";
import { sql, ready } from "./db";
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

export async function createOrder(input: {
  buyer_name: string;
  phone: string;
  email?: string | null;
  quantity: number;
}): Promise<Order> {
  await ready();
  const s = sql();
  const id = newOrderId();
  const unit = TICKET_PRICE_UZS;
  const amount = unit * input.quantity;
  const now = Date.now();
  const rows = await s<Order[]>`
    INSERT INTO orders (id, buyer_name, phone, email, quantity, unit_price, amount, currency, status, created_at)
    VALUES (${id}, ${input.buyer_name}, ${input.phone}, ${input.email ?? null}, ${input.quantity},
            ${unit}, ${amount}, 'UZS', 'pending', ${now})
    RETURNING *`;
  return rows[0];
}

export async function getOrder(id: string): Promise<Order | null> {
  await ready();
  const rows = await sql()<Order[]>`SELECT * FROM orders WHERE id = ${id}`;
  return rows[0] ?? null;
}

export async function listOrders(limit = 200): Promise<Order[]> {
  await ready();
  return sql()<Order[]>`SELECT * FROM orders ORDER BY created_at DESC LIMIT ${limit}`;
}

export async function getTickets(orderId: string): Promise<Ticket[]> {
  await ready();
  return sql()<Ticket[]>`SELECT * FROM tickets WHERE order_id = ${orderId} ORDER BY seq ASC`;
}

export async function getTicketByCode(code: string): Promise<Ticket | null> {
  await ready();
  const rows = await sql()<Ticket[]>`SELECT * FROM tickets WHERE code = ${code}`;
  return rows[0] ?? null;
}

/**
 * Buyurtmani to'langan deb belgilash va biletlarni yaratish (idempotent).
 * Payme/Click/mock to'lov tasdiqlangach chaqiriladi.
 */
export async function markOrderPaid(
  orderId: string,
  provider: string,
  providerTxn?: string,
): Promise<Order | null> {
  await ready();
  const s = sql();
  return s.begin(async (tx) => {
    const found = await tx<Order[]>`SELECT * FROM orders WHERE id = ${orderId} FOR UPDATE`;
    const order = found[0];
    if (!order) return null;

    if (order.status !== "paid") {
      await tx`UPDATE orders SET status='paid', provider=${provider},
               provider_txn=${providerTxn ?? null}, paid_at=${Date.now()} WHERE id=${orderId}`;
    }

    const cnt = await tx<{ c: number }[]>`SELECT COUNT(*)::int AS c FROM tickets WHERE order_id = ${orderId}`;
    if (cnt[0].c === 0) {
      for (let i = 1; i <= order.quantity; i++) {
        await tx`INSERT INTO tickets (id, order_id, code, seq, status)
                 VALUES (${newTicketId()}, ${orderId}, ${newTicketCode()}, ${i}, 'valid')`;
      }
    }

    const updated = await tx<Order[]>`SELECT * FROM orders WHERE id = ${orderId}`;
    return updated[0];
  }) as Promise<Order | null>;
}

export async function cancelOrder(orderId: string): Promise<void> {
  await ready();
  await sql()`UPDATE orders SET status='canceled' WHERE id=${orderId} AND status!='paid'`;
}

/** Biletni kirishda "ishlatilgan" deb belgilash. */
export async function useTicket(
  code: string,
): Promise<{ ok: boolean; reason?: string; ticket?: Ticket; order?: Order }> {
  const ticket = await getTicketByCode(code);
  if (!ticket) return { ok: false, reason: "not_found" };
  const order = await getOrder(ticket.order_id);
  if (!order || order.status !== "paid")
    return { ok: false, reason: "not_paid", ticket, order: order ?? undefined };
  if (ticket.status === "used") return { ok: false, reason: "already_used", ticket, order };

  const now = Date.now();
  const updated = await sql()<Ticket[]>`
    UPDATE tickets SET status='used', used_at=${now}
    WHERE id=${ticket.id} AND status='valid' RETURNING *`;
  if (updated.length === 0) {
    // Poyga holati: kimdir allaqachon ishlatgan
    const fresh = await getTicketByCode(code);
    return { ok: false, reason: "already_used", ticket: fresh ?? ticket, order };
  }
  return { ok: true, ticket: updated[0], order };
}

export interface Stats {
  orders_paid: number;
  orders_pending: number;
  tickets_sold: number;
  tickets_used: number;
  revenue: number;
}

export async function stats(): Promise<Stats> {
  await ready();
  const s = sql();
  const rows = await s<
    { orders_paid: number; orders_pending: number; tickets_sold: number; tickets_used: number; revenue: number }[]
  >`
    SELECT
      (SELECT COUNT(*)::int FROM orders WHERE status='paid')     AS orders_paid,
      (SELECT COUNT(*)::int FROM orders WHERE status='pending')  AS orders_pending,
      (SELECT COUNT(*)::int FROM tickets)                        AS tickets_sold,
      (SELECT COUNT(*)::int FROM tickets WHERE status='used')    AS tickets_used,
      (SELECT COALESCE(SUM(amount),0)::bigint FROM orders WHERE status='paid') AS revenue`;
  return rows[0];
}
