"use server";

import { revalidatePath } from "next/cache";
import { actionFailure } from "@/lib/api/action-failure";
import * as cart from "@/lib/cart/cart";
import type { CartView } from "@/mappers/api-cart-mapper";
import type { ActionResult } from "@/types/action-result";

async function mutate(change: () => Promise<void>, message: string): Promise<ActionResult> {
  try {
    await change();
    revalidatePath("/", "layout");
    return { success: true, message };
  } catch (error) {
    return actionFailure(error);
  }
}

export async function addItemToCart(variantId: string, quantity: number): Promise<ActionResult> {
  if (quantity < 1) return { success: false, message: "Quantity must be at least 1." };
  return mutate(() => cart.changeCartQuantity(variantId, quantity), "Item added to cart.");
}

/** Takes one away; the line is removed when it reaches 0. */
export async function decrementCartItem(variantId: string): Promise<ActionResult> {
  return mutate(() => cart.changeCartQuantity(variantId, -1), "Cart updated.");
}

export async function updateCartItemQuantity(variantId: string, quantity: number): Promise<ActionResult> {
  if (quantity < 1) return { success: false, message: "Quantity must be at least 1." };
  return mutate(() => cart.setCartQuantity(variantId, quantity), "Cart updated.");
}

export async function removeCartItem(variantId: string): Promise<ActionResult> {
  return mutate(() => cart.setCartQuantity(variantId, 0), "Item removed from cart.");
}

/** For the cart drawer. Null means the cart could not be loaded. */
export async function getFullCart(): Promise<CartView | null> {
  try {
    return await cart.getCart();
  } catch (error) {
    actionFailure(error);
    return null;
  }
}
