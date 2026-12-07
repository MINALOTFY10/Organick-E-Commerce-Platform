/** Admin reads of orders (server side only). */

import { notFound } from "next/navigation";
import { ApiError } from "@/lib/api/client";
import type { components } from "@/lib/api/schema";
import { authedSend } from "@/lib/session/authed-send";
import { getAllPages } from "./paged";

type Schemas = components["schemas"];

export type AdminOrderSummary = Schemas["OrderListItemDto"];

export function getAdminOrders() {
  return getAllPages<AdminOrderSummary>("/api/v{version}/admin/orders");
}

export async function getAdminOrder(id: string) {
  try {
    return await authedSend<Schemas["OrderDto"]>("GET", "/api/v{version}/admin/orders/{id}", { params: { id } });
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) notFound();
    throw error;
  }
}
