import { NextRequest, NextResponse } from "next/server";
import { isAdmin } from "@/lib/admin";
import { getTicketByCode, useTicket, getOrder } from "@/lib/orders";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Kirishda QR biletni tekshirish va "ishlatilgan" deb belgilash.
 * mode=check — faqat holatni ko'rish; mode=use — ishlatilgan deb belgilash.
 */
export async function POST(req: NextRequest) {
  if (!(await isAdmin())) return NextResponse.json({ error: "unauthorized" }, { status: 401 });

  let body: { code?: string; mode?: "check" | "use" };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }
  const code = (body.code ?? "").trim();
  if (!code) return NextResponse.json({ error: "missing_code" }, { status: 400 });

  const ticket = await getTicketByCode(code);
  if (!ticket) return NextResponse.json({ result: "not_found" });

  const order = await getOrder(ticket.order_id);

  if (body.mode === "use") {
    const r = await useTicket(code);
    if (r.ok) return NextResponse.json({ result: "ok", ticket: r.ticket, order });
    return NextResponse.json({ result: r.reason, ticket: r.ticket ?? ticket, order });
  }

  // check-only
  let result = "valid";
  if (!order || order.status !== "paid") result = "not_paid";
  else if (ticket.status === "used") result = "already_used";
  return NextResponse.json({ result, ticket, order });
}
