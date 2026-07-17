import "server-only";
import { createHash } from "node:crypto";
import { db } from "./db";
import { getOrder, markOrderPaid } from "./orders";
import { click, APP_URL } from "./config";

/**
 * Click Merchant API (Shop API) — Prepare/Complete.
 * Click serverlari form-urlencoded POST yuboradi.
 * Hujjat: https://docs.click.uz/click-api/
 */

const ACTION = { PREPARE: 0, COMPLETE: 1 };

// Click javob xato kodlari
const E = {
  OK: 0,
  SIGN_FAILED: -1,
  BAD_AMOUNT: -2,
  ACTION_NOT_FOUND: -3,
  ALREADY_PAID: -4,
  NOT_FOUND: -5,
  TXN_CANCELED: -9,
};

export interface ClickRequest {
  click_trans_id: string;
  service_id: string;
  click_paydoc_id?: string;
  merchant_trans_id: string; // = bizning order_id
  merchant_prepare_id?: string;
  amount: string;
  action: string;
  error?: string;
  error_note?: string;
  sign_time: string;
  sign_string: string;
}

function md5(s: string): string {
  return createHash("md5").update(s).digest("hex");
}

function verifySign(r: ClickRequest, isComplete: boolean): boolean {
  const base =
    r.click_trans_id +
    r.service_id +
    click.secretKey +
    r.merchant_trans_id +
    (isComplete ? (r.merchant_prepare_id ?? "") : "") +
    r.amount +
    r.action +
    r.sign_time;
  return md5(base) === r.sign_string;
}

export function handleClickPrepare(r: ClickRequest) {
  if (String(r.action) !== String(ACTION.PREPARE))
    return { error: E.ACTION_NOT_FOUND, error_note: "Invalid action" };
  if (!verifySign(r, false))
    return { error: E.SIGN_FAILED, error_note: "Sign check failed" };

  const order = getOrder(r.merchant_trans_id);
  if (!order) return { error: E.NOT_FOUND, error_note: "Order not found" };
  if (order.status === "paid") return { error: E.ALREADY_PAID, error_note: "Already paid" };
  if (Math.round(Number(r.amount)) !== order.amount)
    return { error: E.BAD_AMOUNT, error_note: "Incorrect amount" };

  // merchant_prepare_id — Complete bosqichida qaytariladi. Order'ga bog'lab saqlaymiz.
  const prepareId = String(Date.now());
  db().prepare(`UPDATE orders SET provider='click', provider_txn=? WHERE id=?`).run(prepareId, order.id);

  return {
    click_trans_id: r.click_trans_id,
    merchant_trans_id: r.merchant_trans_id,
    merchant_prepare_id: prepareId,
    error: E.OK,
    error_note: "Success",
  };
}

export function handleClickComplete(r: ClickRequest) {
  if (String(r.action) !== String(ACTION.COMPLETE))
    return { error: E.ACTION_NOT_FOUND, error_note: "Invalid action" };
  if (!verifySign(r, true))
    return { error: E.SIGN_FAILED, error_note: "Sign check failed" };

  const order = getOrder(r.merchant_trans_id);
  if (!order) return { error: E.NOT_FOUND, error_note: "Order not found" };

  // Click o'z tomonidan xatoni bildirsa (masalan bekor qilingan)
  if (r.error && Number(r.error) < 0)
    return { error: E.TXN_CANCELED, error_note: "Transaction canceled" };

  if (order.provider_txn !== String(r.merchant_prepare_id))
    return { error: E.NOT_FOUND, error_note: "Prepare not found" };
  if (Math.round(Number(r.amount)) !== order.amount)
    return { error: E.BAD_AMOUNT, error_note: "Incorrect amount" };

  if (order.status !== "paid") {
    markOrderPaid(order.id, "click", r.click_trans_id);
  }

  return {
    click_trans_id: r.click_trans_id,
    merchant_trans_id: r.merchant_trans_id,
    merchant_confirm_id: String(Date.now()),
    error: E.OK,
    error_note: "Success",
  };
}

/** Click to'lov sahifasiga yo'naltirish uchun URL. */
export function clickCheckoutUrl(orderId: string, amountSom: number): string {
  const params = new URLSearchParams({
    service_id: click.serviceId,
    merchant_id: click.merchantId,
    amount: String(amountSom),
    transaction_param: orderId,
    return_url: `${APP_URL}/order/${orderId}`,
  });
  return `https://my.click.uz/services/pay?${params.toString()}`;
}
