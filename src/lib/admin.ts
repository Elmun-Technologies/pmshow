import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { ADMIN_PASSWORD, TICKET_SECRET } from "./config";

export const ADMIN_COOKIE = "pmadmin";

/** Admin sessiya tokeni — paroldan mustaqil, TICKET_SECRET bilan imzolangan. */
export function adminToken(): string {
  return createHmac("sha256", TICKET_SECRET).update("admin-session-v1").digest("hex");
}

export function checkPassword(input: string): boolean {
  const a = Buffer.from(input);
  const b = Buffer.from(ADMIN_PASSWORD);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

export async function isAdmin(): Promise<boolean> {
  const store = await cookies();
  const val = store.get(ADMIN_COOKIE)?.value;
  if (!val) return false;
  const expected = adminToken();
  const a = Buffer.from(val);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}
