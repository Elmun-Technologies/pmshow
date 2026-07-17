import { NextRequest, NextResponse } from "next/server";
import { getOrder, markOrderPaid } from "@/lib/orders";
import { ALLOW_MOCK_PAYMENT, payme, click } from "@/lib/config";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * TEST to'lovi. Faqat haqiqiy to'lov kalitlari ulanmagan va ALLOW_MOCK_PAYMENT
 * yoqilgan bo'lsa ishlaydi. Prod'da o'chirib qo'yiladi.
 */
export async function POST(req: NextRequest) {
  const realConfigured = payme.configured || click.configured;
  if (!ALLOW_MOCK_PAYMENT || realConfigured) {
    return NextResponse.json({ error: "mock_disabled" }, { status: 403 });
  }

  let body: { orderId?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }
  if (!body.orderId) return NextResponse.json({ error: "missing_order" }, { status: 400 });

  const order = await getOrder(body.orderId);
  if (!order) return NextResponse.json({ error: "not_found" }, { status: 404 });

  const updated = await markOrderPaid(order.id, "mock");
  return NextResponse.json({ id: updated?.id, status: updated?.status });
}
