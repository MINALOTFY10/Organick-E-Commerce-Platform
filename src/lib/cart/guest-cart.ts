/**
 * The cart of a visitor who is not signed in. It lives in one cookie, as
 * "variantId:quantity" pairs, until sign-in merges it into the saved cart.
 */

import { cookies } from "next/headers";

export interface GuestCartLine {
  variantId: string;
  quantity: number;
}

const GUEST_CART_COOKIE = "og_cart";
const THIRTY_DAYS_SECONDS = 30 * 24 * 60 * 60;

// The same limits the API applies. 50 lines also fit comfortably in a cookie.
const MAX_LINES = 50;
const MAX_QUANTITY = 99;

const LINE = /^([0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}):([1-9]\d?)$/i;

/** Anything a visitor may have typed into the cookie is dropped. */
export function parseGuestCart(raw: string | undefined): GuestCartLine[] {
  return (raw ?? "")
    .split(",")
    .flatMap((part) => {
      const match = LINE.exec(part);
      return match ? [{ variantId: match[1], quantity: Number(match[2]) }] : [];
    })
    .slice(0, MAX_LINES);
}

export function serializeGuestCart(lines: GuestCartLine[]): string {
  return lines.map((line) => `${line.variantId}:${line.quantity}`).join(",");
}

/** The cart with one line set to an exact quantity; 0 removes it. */
export function withQuantity(lines: GuestCartLine[], variantId: string, quantity: number): GuestCartLine[] {
  if (quantity <= 0) return lines.filter((line) => line.variantId !== variantId);

  const next = { variantId, quantity: Math.min(Math.trunc(quantity), MAX_QUANTITY) };
  if (lines.some((line) => line.variantId === variantId)) {
    return lines.map((line) => (line.variantId === variantId ? next : line));
  }
  return lines.length < MAX_LINES ? [...lines, next] : lines;
}

export async function readGuestCart(): Promise<GuestCartLine[]> {
  return parseGuestCart((await cookies()).get(GUEST_CART_COOKIE)?.value);
}

/** Only callable from a server action: pages cannot set cookies. */
export async function writeGuestCart(lines: GuestCartLine[]): Promise<void> {
  const store = await cookies();
  if (lines.length === 0) {
    store.delete(GUEST_CART_COOKIE);
    return;
  }
  store.set({
    name: GUEST_CART_COOKIE,
    value: serializeGuestCart(lines),
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: THIRTY_DAYS_SECONDS,
  });
}
