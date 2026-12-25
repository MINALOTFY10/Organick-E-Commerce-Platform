"use client";

import { useState, useTransition } from "react";
import { cancelOrder } from "@/actions/account-order-actions";

export function CancelOrderButton({ orderId }: { orderId: string }) {
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  const handleClick = () => {
    if (!confirm("Cancel this order?")) return;
    startTransition(async () => {
      const result = await cancelOrder(orderId);
      setError(result.success ? null : result.message);
    });
  };

  return (
    <div className="flex flex-col items-end gap-1">
      <button
        type="button"
        onClick={handleClick}
        disabled={isPending}
        className="border border-red-200 text-red-600 px-5 py-2.5 rounded-xl text-sm font-medium hover:bg-red-50 transition-colors disabled:opacity-50 cursor-pointer"
      >
        {isPending ? "Cancelling…" : "Cancel order"}
      </button>
      {error && <p role="alert" className="text-xs text-red-600">{error}</p>}
    </div>
  );
}
