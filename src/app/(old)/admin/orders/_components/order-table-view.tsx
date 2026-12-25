"use client";

import { useMemo } from "react";
import OrderTable from "@/app/(old)/admin/orders/_components/order-table";
import type { AdminOrderSummary } from "@/lib/admin/orders";
import { useOrderFilters } from "./order-filters-provider";

export default function OrderTableView({ orders }: { orders: AdminOrderSummary[] }) {
  const { search, status } = useOrderFilters();

  const filteredOrders = useMemo(() => {
    const term = search.toLowerCase();
    return orders.filter(
      (o) =>
        (o.orderNumber.toLowerCase().includes(term) || o.customerName.toLowerCase().includes(term)) &&
        (status === "ALL" || o.status === status),
    );
  }, [orders, search, status]);

  return (
    <div className="bg-[#1a3d32] rounded-2xl border border-[#2a4d42] overflow-hidden">
      <OrderTable orders={filteredOrders} />
    </div>
  );
}
