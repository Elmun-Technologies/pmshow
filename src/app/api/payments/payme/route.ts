import { NextRequest, NextResponse } from "next/server";
import { handlePaymeRpc, verifyPaymeAuth } from "@/lib/payme";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  let body: { id?: unknown; method?: string; params?: Record<string, unknown> };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } });
  }

  // Autentifikatsiya (X-Auth: Basic Paycom:KEY)
  if (!verifyPaymeAuth(req.headers.get("authorization"))) {
    return NextResponse.json({
      jsonrpc: "2.0",
      id: body?.id ?? null,
      error: { code: -32504, message: { ru: "Недостаточно привилегий", uz: "Ruxsat yetarli emas", en: "Insufficient privileges" } },
    });
  }

  const result = await handlePaymeRpc(body);
  return NextResponse.json(result);
}
