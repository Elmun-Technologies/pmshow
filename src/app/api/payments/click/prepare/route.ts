import { NextResponse } from "next/server";
import { handleClickPrepare } from "@/lib/click";
import { parseClickRequest } from "@/lib/click-parse";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const r = await parseClickRequest(req);
  return NextResponse.json(await handleClickPrepare(r));
}
