"use server";

import { speaks } from "@/i18n/speaks";
import type { Address, Order } from "@/lib/account/account";
import { knownArea, newAddress } from "@/lib/account/address-body";
import { ApiError } from "@/lib/api/client";
import { authedSend } from "@/lib/session/authed-send";

export interface OrderAnswer {
  /** The id of the order. */
  order?: string;
  /**
   * signIn: the visitor is not signed in any more.
   * address: the shop does not take this address.
   * changed: something in the basket is gone or not enough.
   * silent: the shop did not answer, and nothing was ordered.
   * unsure: the shop did not answer to the order itself, so it may be there.
   */
  problem?: "signIn" | "address" | "changed" | "silent" | "unsure";
  /** A new address that was saved before the order failed. The next try uses it, so that it is not saved twice. */
  addressId?: string;
}

const statusOf = (error: unknown) => (error instanceof ApiError ? error.status : 0);
/** The shop understood, and said no. */
const isRefusal = (status: number) => status >= 400 && status < 500 && status !== 429;

/** The id of the address that the order goes to. It saves a new address, and gives an address from before the areas its area. */
async function saveAddress(answers: FormData): Promise<string> {
  const id = String(answers.get("addressId") ?? ""), area = String(answers.get("area") ?? "");
  if (id && !area) return id;
  if (id) {
    await knownArea(area);
    const saved = (await authedSend<Address[]>("GET", "/api/v{version}/addresses")).find((address) => address.id === id);
    if (!saved) throw new ApiError(404, "This address is not known.");
    const { fullName, phone, line1, line2, city, governorate, postalCode } = saved;
    await authedSend("PUT", "/api/v{version}/addresses/{id}", { params: { id }, body: { fullName, phone, line1, line2, city, governorate, postalCode, area } });
    return id;
  }
  return (await authedSend<Address>("POST", "/api/v{version}/addresses", { body: { ...(await newAddress(answers)), isDefault: false } })).id;
}

/** Orders what is in the saved basket, to pay in cash at the door. The API checks the prices, the stock and whose address it is. */
export async function placeOrder(answers: FormData): Promise<OrderAnswer> {
  const read = (name: string) => String(answers.get(name) ?? "").trim();

  let addressId: string;
  try {
    addressId = await saveAddress(answers);
  } catch (error) {
    const status = statusOf(error);
    if (status === 401) return { problem: "signIn" };
    if (isRefusal(status)) return { problem: "address" };
    console.error("Could not save the address:", (error as Error).message);
    return { problem: "silent" };
  }

  try {
    const order = await authedSend<Order>("POST", "/api/v{version}/orders", { body: { addressId, customerNote: read("note") || null }, headers: await speaks() });
    return { order: order.id };
  } catch (error) {
    const status = statusOf(error), saved = addressId === read("addressId") ? {} : { addressId };
    if (status === 401) return { problem: "signIn", ...saved };
    if (isRefusal(status)) return { problem: "changed", ...saved };
    console.error("Could not place the order:", (error as Error).message);
    return { problem: status === 429 ? "silent" : "unsure", ...saved };
  }
}
