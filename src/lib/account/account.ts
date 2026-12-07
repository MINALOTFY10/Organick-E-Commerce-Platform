/** Reads for the signed-in customer (server side only). */

import { ApiError } from "@/lib/api/client";
import type { components } from "@/lib/api/schema";
import { authedSend, getAccessToken } from "@/lib/session/authed-send";

type Schemas = components["schemas"];

export type Address = Schemas["AddressDto"];
export type Order = Schemas["OrderDto"];
export type FavouriteProduct = Schemas["FavouriteProductDto"];
export type OrderSummary = Schemas["OrderListItemDto"];
export type MyReview = Schemas["MyReviewDto"];

export function getAddresses() {
  return authedSend<Address[]>("GET", "/api/v{version}/addresses");
}

export function getMyOrders(page: number, pageSize = 10) {
  return authedSend<Schemas["PagedResultOfOrderListItemDto"]>("GET", "/api/v{version}/orders", {
    query: { page, pageSize },
  });
}

async function orNull<T>(request: Promise<T>): Promise<T | null> {
  try {
    return await request;
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) return null;
    throw error;
  }
}

export function getMyOrder(id: string) {
  // Anything that is not an id cannot be an order.
  if (!/^[0-9a-f-]{36}$/i.test(id)) return Promise.resolve(null);
  return orNull(authedSend<Order>("GET", "/api/v{version}/orders/{id}", { params: { id } }));
}

export function getFavourites() {
  return authedSend<FavouriteProduct[]>("GET", "/api/v{version}/favourites");
}

/** For the heart buttons. It must never break a page. */
export async function getFavouriteIds(): Promise<string[]> {
  if (!(await getAccessToken())) return [];
  try {
    return await authedSend<string[]>("GET", "/api/v{version}/favourites/ids");
  } catch (error) {
    console.error("Could not load favourites:", (error as Error).message);
    return [];
  }
}

export function getMyReview(productId: string) {
  return orNull(
    authedSend<MyReview>("GET", "/api/v{version}/products/{productId}/reviews/mine", { params: { productId } }),
  );
}
