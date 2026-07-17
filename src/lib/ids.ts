import { randomBytes } from "node:crypto";

const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // o'qishga qulay (0/O, 1/I yo'q)

function base32(bytes: Buffer): string {
  let out = "";
  for (const b of bytes) out += ALPHABET[b % ALPHABET.length];
  return out;
}

/** Buyurtma ID: PS-XXXXXX (ko'rinadigan, qisqa). */
export function newOrderId(): string {
  return "PS-" + base32(randomBytes(6));
}

/** Bilet kodi: uzun, taxmin qilib bo'lmaydigan. */
export function newTicketCode(): string {
  return "TK-" + base32(randomBytes(16));
}

export function newTicketId(): string {
  return base32(randomBytes(10)).toLowerCase();
}
