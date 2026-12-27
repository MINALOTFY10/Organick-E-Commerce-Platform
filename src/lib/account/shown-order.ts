import type { ShownOrder } from "@/components/order/order-sheet";
import { text } from "@/lib/api/shop-data";
import type { Order } from "./account";

/** What a page shows of an order. */
export const shownOrder = ({ orderNumber, shippingAddress: { area, line1, line2 }, subtotal, shippingFee, items }: Order): ShownOrder => ({
  number: orderNumber, area: area ?? null, street: [line1, line2].filter(Boolean).join(", "), subtotal: Number(subtotal), delivery: Number(shippingFee),
  lines: items.map((item) => ({ id: item.variantId, name: text(item.productName, item.productNameAr), quantity: Number(item.quantity), price: Number(item.lineTotal) })),
});
