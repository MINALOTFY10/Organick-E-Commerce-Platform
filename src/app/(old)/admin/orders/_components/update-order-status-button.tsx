"use client";

import { useState, useTransition } from "react";
import { Loader2 } from "lucide-react";
import { updateOrderStatus } from "@/actions/order-actions";
import { nextStatuses, type OrderStatus } from "@/lib/admin/order-status";

const LABELS: Record<OrderStatus, string> = {
  Pending: "Mark as pending",
  Confirmed: "Confirm order",
  Shipped: "Mark as shipped",
  Delivered: "Mark as delivered",
  NotDelivered: "Nobody was there",
  Cancelled: "Cancel order",
};

/** Asked first, because these cannot be undone. */
const SURE: Partial<Record<OrderStatus, string>> = {
  NotDelivered: "Close this order as not delivered? This cannot be undone. The stock stays as it is.",
  Cancelled: "Cancel this order? This cannot be undone.",
};

export function UpdateOrderStatusButton({ orderId, currentStatus }: { orderId: string; currentStatus: string }) {
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState("");

  const move = (status: OrderStatus) => {
    const question = SURE[status];
    if (question && !confirm(question)) return;
    startTransition(async () => {
      const result = await updateOrderStatus(orderId, status);
      setError(result.success ? "" : result.message);
    });
  };

  return (
    <div className="flex flex-wrap items-center gap-3">
      {pending && <Loader2 className="w-5 h-5 animate-spin text-gray-300" />}
      {error && <span className="text-sm text-red-400">{error}</span>}
      {nextStatuses(currentStatus).map((status) => (
        <button
          key={status}
          onClick={() => move(status)}
          disabled={pending}
          className={`px-4 py-2 rounded-lg font-bold cursor-pointer disabled:opacity-50 ${
            SURE[status] ? "bg-red-500/20 text-red-300 hover:bg-red-500/30" : "bg-[#00ff7f] text-slate-800"
          }`}
        >
          {LABELS[status]}
        </button>
      ))}
    </div>
  );
}
