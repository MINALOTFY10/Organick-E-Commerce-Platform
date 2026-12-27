import { statusLabel } from "@/lib/admin/order-status";

const STYLES: Record<string, string> = {
  Pending: "bg-amber-50 text-amber-700 border-amber-200",
  Confirmed: "bg-sky-50 text-sky-700 border-sky-200",
  Shipped: "bg-blue-50 text-blue-700 border-blue-200",
  Delivered: "bg-green-50 text-green-700 border-green-200",
  NotDelivered: "bg-orange-50 text-orange-700 border-orange-200",
  Cancelled: "bg-red-50 text-red-700 border-red-200",
};

export function OrderStatusBadge({ status }: { status: string }) {
  return (
    <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full border ${STYLES[status] ?? "bg-gray-50 text-gray-600"}`}>
      {statusLabel(status)}
    </span>
  );
}

export function formatOrderDate(value: string) {
  return new Date(value).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Africa/Cairo",
  });
}
