"use client";

import { useState } from "react";
import { CheckSquare, Loader2, ShoppingBag } from "lucide-react";
import { useRouter } from "next/navigation";
import { DataTable, Column } from "@/components/admin/data-table";
import { formatCents, toCents } from "@/lib/constants/currency";
import { OrderStatusBadge, formatOrderDate } from "@/app/(old)/admin/orders/_components/order-status";
import { ORDER_STATUSES, statusLabel, type OrderStatus } from "@/lib/admin/order-status";
import type { AdminOrderSummary } from "@/lib/admin/orders";
import { bulkUpdateOrderStatus } from "@/actions/order-actions";

// "Pending" is where every order starts, so nothing can be moved to it.
const TARGET_STATUSES = ORDER_STATUSES.filter((status) => status !== "Pending");

export default function OrderTable({ orders }: { orders: AdminOrderSummary[] }) {
  const router = useRouter();
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [bulkStatus, setBulkStatus] = useState<OrderStatus>("Confirmed");
  const [bulkLoading, setBulkLoading] = useState(false);
  const [bulkMessage, setBulkMessage] = useState<{ success: boolean; text: string } | null>(null);

  const handleBulkUpdate = async () => {
    if (!confirm(`Set ${selectedIds.size} order${selectedIds.size === 1 ? "" : "s"} to ${statusLabel(bulkStatus)}?`)) return;
    setBulkLoading(true);
    setBulkMessage(null);
    const result = await bulkUpdateOrderStatus(Array.from(selectedIds), bulkStatus);
    setBulkLoading(false);
    setSelectedIds(new Set());
    setBulkMessage({ success: result.success, text: result.message });
  };

  const columns: Column<AdminOrderSummary>[] = [
    {
      header: "ORDER",
      cell: (order) => <span className="font-mono text-[#00ff7f]">{order.orderNumber}</span>,
    },
    {
      header: "CUSTOMER",
      cell: (order) => <span className="text-sm font-semibold text-white">{order.customerName}</span>,
    },
    {
      header: "ITEMS",
      cell: (order) => <span className="text-white">{Number(order.itemCount)}</span>,
    },
    {
      header: "AMOUNT",
      cell: (order) => <span className="text-white font-bold">{formatCents(toCents(order.total))}</span>,
    },
    {
      header: "CREATED AT",
      cell: (order) => <span className="text-white">{formatOrderDate(order.createdAt)}</span>,
    },
    {
      header: "STATUS",
      cell: (order) => <OrderStatusBadge status={order.status} />,
    },
  ];

  const EmptyState = (
    <>
      <ShoppingBag className="w-16 h-16 text-gray-700 mx-auto mb-4" />
      <p className="text-gray-400 font-semibold">No orders found</p>
    </>
  );

  return (
    <div className="space-y-3">
      {selectedIds.size > 0 && (
        <div className="flex flex-wrap items-center gap-3 bg-[#0d2820] border border-[#2a4d42] rounded-xl px-5 py-3">
          <span className="text-sm text-gray-300 font-medium">
            {selectedIds.size} order{selectedIds.size === 1 ? "" : "s"} selected
          </span>
          <div className="flex items-center gap-2 ml-auto">
            <select
              value={bulkStatus}
              onChange={(e) => setBulkStatus(e.target.value as OrderStatus)}
              className="bg-[#1a3d32] border border-[#2a4d42] text-gray-300 text-sm rounded-lg px-3 py-2 focus:outline-none focus:ring-1 focus:ring-[#00ff7f] cursor-pointer"
            >
              {TARGET_STATUSES.map((s) => (
                <option key={s} value={s}>{statusLabel(s)}</option>
              ))}
            </select>
            <button
              onClick={handleBulkUpdate}
              disabled={bulkLoading}
              className="flex items-center gap-2 px-4 py-2 bg-[#00ff7f]/20 text-[#00ff7f] rounded-lg text-sm font-semibold hover:bg-[#00ff7f]/30 transition-colors disabled:opacity-50 cursor-pointer"
            >
              {bulkLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <CheckSquare className="w-4 h-4" />}
              Apply to selected
            </button>
            <button
              onClick={() => setSelectedIds(new Set())}
              className="px-3 py-2 text-gray-400 hover:text-white text-sm rounded-lg hover:bg-[#2a4d42] transition-colors cursor-pointer"
            >
              Clear
            </button>
          </div>
        </div>
      )}

      {bulkMessage && (
        <div className={`px-4 py-2 rounded-lg text-sm font-medium ${
          bulkMessage.success ? "bg-emerald-500/20 text-emerald-400" : "bg-red-500/20 text-red-400"
        }`}>
          {bulkMessage.text}
        </div>
      )}

      <DataTable
        data={orders}
        columns={columns}
        emptyState={EmptyState}
        onRowClick={(order) => router.push(`/admin/orders/${order.id}`)}
        selectable
        getRowId={(o) => o.id}
        selectedIds={selectedIds}
        onSelectionChange={setSelectedIds}
      />
    </div>
  );
}

