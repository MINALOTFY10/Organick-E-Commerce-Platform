/** Order statuses and the moves the API allows between them. */

import type { components } from "@/lib/api/schema";

export type OrderStatus = NonNullable<components["schemas"]["OrderStatus"]>;

export const ORDER_STATUSES: OrderStatus[] = ["Pending", "Confirmed", "Shipped", "Delivered", "Cancelled"];

const NEXT: Record<OrderStatus, OrderStatus[]> = {
  Pending: ["Confirmed", "Cancelled"],
  Confirmed: ["Shipped", "Cancelled"],
  Shipped: ["Delivered"],
  Delivered: [],
  Cancelled: [],
};

export function nextStatuses(status: string): OrderStatus[] {
  return NEXT[status as OrderStatus] ?? [];
}
