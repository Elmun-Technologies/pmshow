import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { createOrder } from "@/lib/orders";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const schema = z.object({
  buyer_name: z.string().trim().min(3).max(120),
  phone: z.string().trim().min(7).max(30),
  email: z.string().trim().email().max(160).nullable().optional(),
  quantity: z.number().int().min(1).max(50),
});

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }

  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "validation", details: parsed.error.flatten() }, { status: 422 });
  }

  const order = await createOrder({
    buyer_name: parsed.data.buyer_name,
    phone: parsed.data.phone,
    email: parsed.data.email ?? null,
    quantity: parsed.data.quantity,
  });

  return NextResponse.json({ id: order.id, amount: order.amount, status: order.status });
}
