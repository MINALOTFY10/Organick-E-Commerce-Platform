"use client";

import type { AdminOrderSummary } from "@/lib/admin/orders";
import OrderFilters from "./order-filters";
import { useOrderFilters } from "./order-filters-provider";

export default function OrderFiltersView({ orders }: { orders: AdminOrderSummary[] }) {
  const { search, setSearch, status, setStatus } = useOrderFilters();

  return (
    <OrderFilters
      statuses={orders.map((order) => order.status)}
      search={search}
      onSearch={setSearch}
      status={status}
      onStatus={setStatus}
    />
  );
}
