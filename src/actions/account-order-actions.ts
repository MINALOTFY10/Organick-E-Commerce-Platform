"use server";

import { refresh, revalidatePath } from "next/cache";
import { getMyOrder, type Order } from "@/lib/account/account";
import { actionFailure } from "@/lib/api/action-failure";
import { authedSend } from "@/lib/session/authed-send";
import type { ActionResult } from "@/types/action-result";

/** Adds the lines of a past order to the cart. Sold-out products are skipped by the API. */
export async function reorderItems(orderId: string): Promise<ActionResult> {
  try {
    const order = await getMyOrder(orderId);
    if (!order) return { success: false, message: "Order not found.", status: 404 };

    await authedSend("POST", "/api/v{version}/cart/merge", {
      body: { items: order.items.map(({ variantId, quantity }) => ({ variantId, quantity })) },
    });
    revalidatePath("/", "layout");
    return { success: true, message: "Added to your cart." };
  } catch (error) {
    return actionFailure(error);
  }
}

/** Where the order is now. Null when the shop does not answer: then the page keeps what it shows. */
export async function orderStatus(orderId: string): Promise<string | null> {
  try {
    return (await getMyOrder(orderId))?.status ?? null;
  } catch {
    return null;
  }
}

/** Allowed by the API only while the order is still pending. */
export async function cancelOrder(orderId: string): Promise<ActionResult> {
  try {
    await authedSend<Order>("POST", "/api/v{version}/orders/{id}/cancel", { params: { id: orderId } });
    refresh();
    return { success: true, message: "Order cancelled." };
  } catch (error) {
    return actionFailure(error);
  }
}
