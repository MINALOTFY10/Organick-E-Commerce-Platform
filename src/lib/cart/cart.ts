/**
 * One cart for both kinds of visitor (server side only): signed in, it is saved
 * by the API; otherwise it is the cookie in `guest-cart.ts`.
 */

import { ApiError, apiSend } from "@/lib/api/client";
import type { components } from "@/lib/api/schema";
import { getAccessToken } from "@/lib/session/authed-send";
import { EMPTY_CART, toCart, type CartView } from "@/mappers/api-cart-mapper";
import { readGuestCart, withQuantity, writeGuestCart, type GuestCartLine } from "./guest-cart";

type CartDto = components["schemas"]["CartDto"];

async function priceGuestCart(items: GuestCartLine[]): Promise<CartView> {
  if (items.length === 0) return EMPTY_CART;
  return toCart(await apiSend<CartDto>("POST", "/api/v{version}/cart/preview", { body: { items } }));
}

export async function getCart(): Promise<CartView> {
  const accessToken = await getAccessToken();
  if (!accessToken) return priceGuestCart(await readGuestCart());
  return toCart(await apiSend<CartDto>("GET", "/api/v{version}/cart", { accessToken }));
}

/** The number in the navigation bar. It must never break a page. */
export async function getCartCount(): Promise<number> {
  try {
    if (await getAccessToken()) return (await getCart()).itemCount;
    return (await readGuestCart()).reduce((total, line) => total + line.quantity, 0);
  } catch (error) {
    console.error("Could not count the cart:", (error as Error).message);
    return 0;
  }
}

/** Sets the exact quantity of one product; 0 removes it. */
export async function setCartQuantity(variantId: string, quantity: number): Promise<void> {
  const accessToken = await getAccessToken();
  if (accessToken) {
    await apiSend("PUT", "/api/v{version}/cart/items/{variantId}", {
      params: { variantId },
      body: { quantity },
      accessToken,
    });
    return;
  }

  const lines = await readGuestCart();
  const previous = lines.find((line) => line.variantId === variantId)?.quantity ?? 0;
  const next = withQuantity(lines, variantId, quantity);

  // Ask for more only when the API says there is enough.
  if (quantity > previous) {
    const cart = await priceGuestCart(next);
    if (!cart.items.some((item) => item.variantId === variantId && item.isAvailable)) {
      throw new ApiError(409, "There is not enough stock for that quantity.");
    }
  }
  await writeGuestCart(next);
}

/** Adds to (or, with a negative number, takes from) what is already in the cart. */
export async function changeCartQuantity(variantId: string, delta: number): Promise<void> {
  const items = (await getAccessToken()) ? (await getCart()).items : await readGuestCart();
  const current = items.find((item) => item.variantId === variantId)?.quantity ?? 0;
  await setCartQuantity(variantId, Math.max(0, current + delta));
}

/** Right after sign-in: move the browser cart into the saved cart. */
export async function mergeGuestCart(accessToken: string): Promise<void> {
  const items = await readGuestCart();
  if (items.length === 0) return;
  await apiSend("POST", "/api/v{version}/cart/merge", { body: { items }, accessToken });
  await writeGuestCart([]);
}
