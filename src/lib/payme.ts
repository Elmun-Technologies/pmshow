import "server-only";
import { db } from "./db";
import { getOrder, markOrderPaid, cancelOrder } from "./orders";
import { payme, APP_URL, TICKET_PRICE_TIYIN } from "./config";

/**
 * Payme Merchant API (JSON-RPC 2.0) implementatsiyasi.
 * Payme serverlari bu endpointga so'rov yuboradi (server-to-server).
 * Hujjat: https://developer.help.paycom.uz/protokol-merchant-api/
 */

// Payme xato kodlari
const ERR = {
  AUTH: -32504,
  METHOD: -32601,
  PARSE: -32700,
  AMOUNT: -31001,
  TXN_NOT_FOUND: -31003,
  CANT_PERFORM: -31008,
  ORDER_NOT_FOUND: -31050,
  ORDER_BUSY: -31099,
};

// Payme transaction state
const STATE = { CREATED: 1, PERFORMED: 2, CANCELED: -1, CANCELED_AFTER_PERFORM: -2 };

type Msg = { ru: string; uz: string; en: string };
function m(ru: string, uz: string, en: string): Msg {
  return { ru, uz, en };
}

interface PaymeRow {
  paycom_id: string;
  order_id: string;
  amount: number;
  state: number;
  reason: number | null;
  create_time: number;
  perform_time: number;
  cancel_time: number;
}

function findTxn(id: string): PaymeRow | undefined {
  return db().prepare(`SELECT * FROM payme_transactions WHERE paycom_id = ?`).get(id) as PaymeRow | undefined;
}

function rpcError(id: unknown, code: number, message: Msg, data?: string) {
  return { jsonrpc: "2.0", id, error: { code, message, ...(data ? { data } : {}) } };
}
function rpcResult(id: unknown, result: unknown) {
  return { jsonrpc: "2.0", id, result };
}

/** X-Auth: Basic tekshirish. Login: "Paycom", parol: merchant key. */
export function verifyPaymeAuth(authHeader: string | null): boolean {
  if (!authHeader?.startsWith("Basic ")) return false;
  let decoded = "";
  try {
    decoded = Buffer.from(authHeader.slice(6), "base64").toString("utf8");
  } catch {
    return false;
  }
  const idx = decoded.indexOf(":");
  const pass = idx >= 0 ? decoded.slice(idx + 1) : "";
  const keys = [payme.key, payme.testKey].filter(Boolean);
  return keys.includes(pass);
}

function checkOrderForAmount(orderId: string, amount: number) {
  const order = getOrder(orderId);
  if (!order) return { error: ERR.ORDER_NOT_FOUND as number };
  if (order.amount * 100 !== amount) return { error: ERR.AMOUNT as number };
  return { order };
}

export function handlePaymeRpc(body: {
  id?: unknown;
  method?: string;
  params?: Record<string, unknown>;
}) {
  const id = body?.id ?? null;
  const method = body?.method;
  const params = (body?.params ?? {}) as Record<string, unknown>;

  switch (method) {
    case "CheckPerformTransaction": {
      const account = (params.account ?? {}) as Record<string, string>;
      const amount = Number(params.amount);
      const chk = checkOrderForAmount(account.order_id, amount);
      if (chk.error === ERR.ORDER_NOT_FOUND)
        return rpcError(id, ERR.ORDER_NOT_FOUND, m("Заказ не найден", "Buyurtma topilmadi", "Order not found"), "order_id");
      if (chk.error === ERR.AMOUNT)
        return rpcError(id, ERR.AMOUNT, m("Неверная сумма", "Summa noto'g'ri", "Invalid amount"));
      return rpcResult(id, { allow: true });
    }

    case "CreateTransaction": {
      const account = (params.account ?? {}) as Record<string, string>;
      const amount = Number(params.amount);
      const paycomId = String(params.id);
      const time = Number(params.time);

      const existing = findTxn(paycomId);
      if (existing) {
        if (existing.state !== STATE.CREATED)
          return rpcError(id, ERR.CANT_PERFORM, m("Невозможно выполнить операцию", "Amalni bajarib bo'lmaydi", "Unable to perform"));
        return rpcResult(id, { create_time: existing.create_time, transaction: existing.paycom_id, state: existing.state });
      }

      const chk = checkOrderForAmount(account.order_id, amount);
      if (chk.error === ERR.ORDER_NOT_FOUND)
        return rpcError(id, ERR.ORDER_NOT_FOUND, m("Заказ не найден", "Buyurtma topilmadi", "Order not found"), "order_id");
      if (chk.error === ERR.AMOUNT)
        return rpcError(id, ERR.AMOUNT, m("Неверная сумма", "Summa noto'g'ri", "Invalid amount"));

      const order = chk.order!;
      if (order.status === "paid")
        return rpcError(id, ERR.CANT_PERFORM, m("Заказ уже оплачен", "Buyurtma allaqachon to'langan", "Order already paid"));

      // Bir buyurtma uchun boshqa faol tranzaksiya bo'lsa — band
      const active = db()
        .prepare(`SELECT COUNT(*) c FROM payme_transactions WHERE order_id=? AND state=1`)
        .get(order.id) as { c: number };
      if (active.c > 0)
        return rpcError(id, ERR.ORDER_BUSY, m("Заказ в процессе оплаты", "Buyurtma to'lov jarayonida", "Order is busy"));

      db()
        .prepare(
          `INSERT INTO payme_transactions (paycom_id, order_id, amount, state, create_time) VALUES (?, ?, ?, 1, ?)`,
        )
        .run(paycomId, order.id, amount, time);
      return rpcResult(id, { create_time: time, transaction: paycomId, state: STATE.CREATED });
    }

    case "PerformTransaction": {
      const paycomId = String(params.id);
      const txn = findTxn(paycomId);
      if (!txn) return rpcError(id, ERR.TXN_NOT_FOUND, m("Транзакция не найдена", "Tranzaksiya topilmadi", "Transaction not found"));
      if (txn.state === STATE.PERFORMED)
        return rpcResult(id, { transaction: txn.paycom_id, perform_time: txn.perform_time, state: txn.state });
      if (txn.state !== STATE.CREATED)
        return rpcError(id, ERR.CANT_PERFORM, m("Невозможно выполнить", "Bajarib bo'lmaydi", "Unable to perform"));

      const now = Date.now();
      db().prepare(`UPDATE payme_transactions SET state=2, perform_time=? WHERE paycom_id=?`).run(now, paycomId);
      markOrderPaid(txn.order_id, "payme", paycomId);
      return rpcResult(id, { transaction: paycomId, perform_time: now, state: STATE.PERFORMED });
    }

    case "CancelTransaction": {
      const paycomId = String(params.id);
      const reason = params.reason != null ? Number(params.reason) : null;
      const txn = findTxn(paycomId);
      if (!txn) return rpcError(id, ERR.TXN_NOT_FOUND, m("Транзакция не найдена", "Tranzaksiya topilmadi", "Transaction not found"));

      if (txn.state === STATE.CANCELED || txn.state === STATE.CANCELED_AFTER_PERFORM)
        return rpcResult(id, { transaction: txn.paycom_id, cancel_time: txn.cancel_time, state: txn.state });

      const now = Date.now();
      const newState = txn.state === STATE.PERFORMED ? STATE.CANCELED_AFTER_PERFORM : STATE.CANCELED;
      db()
        .prepare(`UPDATE payme_transactions SET state=?, cancel_time=?, reason=? WHERE paycom_id=?`)
        .run(newState, now, reason, paycomId);
      // To'langan bo'lsa — buyurtmani bekor qilamiz
      if (txn.state === STATE.PERFORMED) cancelOrder(txn.order_id);
      return rpcResult(id, { transaction: paycomId, cancel_time: now, state: newState });
    }

    case "CheckTransaction": {
      const paycomId = String(params.id);
      const txn = findTxn(paycomId);
      if (!txn) return rpcError(id, ERR.TXN_NOT_FOUND, m("Транзакция не найдена", "Tranzaksiya topilmadi", "Transaction not found"));
      return rpcResult(id, {
        create_time: txn.create_time,
        perform_time: txn.perform_time,
        cancel_time: txn.cancel_time,
        transaction: txn.paycom_id,
        state: txn.state,
        reason: txn.reason,
      });
    }

    case "GetStatement": {
      const from = Number(params.from);
      const to = Number(params.to);
      const rows = db()
        .prepare(`SELECT * FROM payme_transactions WHERE create_time BETWEEN ? AND ? ORDER BY create_time ASC`)
        .all(from, to) as PaymeRow[];
      return rpcResult(id, {
        transactions: rows.map((r) => ({
          id: r.paycom_id,
          time: r.create_time,
          amount: r.amount,
          account: { order_id: r.order_id },
          create_time: r.create_time,
          perform_time: r.perform_time,
          cancel_time: r.cancel_time,
          transaction: r.paycom_id,
          state: r.state,
          reason: r.reason,
        })),
      });
    }

    default:
      return rpcError(id, ERR.METHOD, m("Метод не найден", "Metod topilmadi", "Method not found"));
  }
}

/** Payme checkout sahifasiga yo'naltirish uchun URL yaratish. */
export function paymeCheckoutUrl(orderId: string, amountSom: number, lang: "uz" | "ru"): string {
  const amountTiyin = amountSom * 100;
  const parts = [
    `m=${payme.merchantId}`,
    `ac.order_id=${orderId}`,
    `a=${amountTiyin}`,
    `c=${APP_URL}/order/${orderId}`,
    `l=${lang}`,
    `cr=UZS`,
  ].join(";");
  const encoded = Buffer.from(parts, "utf8").toString("base64");
  return `${payme.checkoutUrl}/${encoded}`;
}

export { TICKET_PRICE_TIYIN };
