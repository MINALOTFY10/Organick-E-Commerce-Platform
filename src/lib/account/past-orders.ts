/** The orders of the signed-in customer, as the account shows them (server side only). */

import { text } from "@/lib/api/shop-data";
import { photoOf } from "@/lib/shop/food-photos";
import type { Text } from "@/lib/shop/lang";
import type { Shelf, ShelfProduct } from "@/lib/shop/shelf";
import { getMyOrders } from "./account";

export interface PastOrder {
  id: string;
  number: string;
  status: string;
  at: string;
  total: number;
  food: { id: string; name: Text; quantity: number }[];
  /** The food of this order with the best photo. Food that the shop does not sell any more has none. */
  front?: ShelfProduct;
}

/** On a wide screen they stand in one row. */
const ON_ONE_PAGE = 4;

export async function getPastOrders(page: number, { products }: Shelf): Promise<{ orders: PastOrder[]; pages: number }> {
  const { items, totalPages } = await getMyOrders(page, ON_ONE_PAGE);
  const orders = items.map(({ id, orderNumber, status, createdAt, total, lines }): PastOrder => {
    const known = lines.flatMap(({ productId }) => products.find((product) => product.id === productId) ?? []);
    return {
      id, number: orderNumber, status, at: createdAt, total: Number(total),
      food: lines.map((line) => ({ id: line.productId, name: text(line.productName, line.productNameAr), quantity: Number(line.quantity) })),
      front: known.find(photoOf) ?? known[0],
    };
  });
  return { orders, pages: Number(totalPages) };
}
