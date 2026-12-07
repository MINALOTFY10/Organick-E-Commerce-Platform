"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import type { Address, Order } from "@/lib/account/account";
import { actionFailure } from "@/lib/api/action-failure";
import { authedSend } from "@/lib/session/authed-send";
import { readAddress } from "@/lib/account/address-form";

export type CheckoutState = {
  message: string;
  /** Set when a new address was saved but the order failed, so a retry reuses it. */
  addressId?: string;
};

/** Places a cash-on-delivery order from the saved cart. The API checks prices and stock. */
export async function placeOrder(_previous: CheckoutState, formData: FormData): Promise<CheckoutState> {
  let addressId = String(formData.get("addressId") ?? "");
  let order: Order;

  try {
    if (!addressId) {
      const address = await authedSend<Address>("POST", "/api/v{version}/addresses", {
        body: { ...readAddress(formData), isDefault: false },
      });
      addressId = address.id;
      revalidatePath("/checkout");
    }

    const customerNote = String(formData.get("customerNote") ?? "").trim() || null;
    order = await authedSend<Order>("POST", "/api/v{version}/orders", { body: { addressId, customerNote } });
  } catch (error) {
    return { message: actionFailure(error).message, addressId: addressId || undefined };
  }

  revalidatePath("/", "layout");
  redirect(`/thankyou?order=${order.id}`);
}
