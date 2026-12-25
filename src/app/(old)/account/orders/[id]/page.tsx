import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, MapPin, Package } from "lucide-react";
import { getMyOrder } from "@/lib/account/account";
import { formatCents, toCents } from "@/lib/constants/currency";
import OrderLines from "../_components/order-lines";
import { CancelOrderButton } from "../_components/cancel-order-button";
import { formatOrderDate, OrderStatusBadge } from "../_components/order-status";
import { ReorderButton } from "../_components/reorder-button";

interface OrderDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function OrderDetailPage({ params }: OrderDetailPageProps) {
  const { id } = await params;
  const order = await getMyOrder(id);
  if (!order) notFound();

  const address = order.shippingAddress;

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between flex-wrap gap-4">
        <div>
          <Link
            href="/account/orders"
            className="flex items-center gap-1 text-sm text-(--muted-foreground) hover:text-(--primary-color) transition-colors mb-3"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Orders
          </Link>
          <h2 className="text-2xl font-bold text-(--primary-color)">{order.orderNumber}</h2>
          <div className="flex items-center gap-3 mt-2">
            <OrderStatusBadge status={order.status} />
            <span className="text-sm text-(--muted-foreground)">{formatOrderDate(order.createdAt)}</span>
          </div>
        </div>

        <div className="flex items-start gap-3 flex-wrap">
          {order.status === "Pending" && <CancelOrderButton orderId={order.id} />}
          <ReorderButton orderId={order.id} />
        </div>
      </div>

      <div className="rounded-2xl bg-white shadow-sm border border-gray-100 p-6">
        <h3 className="text-sm font-semibold text-(--primary-color) flex items-center gap-2 mb-4">
          <Package className="w-4 h-4" />
          Items ({order.items.length})
        </h3>
        <OrderLines order={order} />
        <p className="mt-3 text-xs text-(--muted-foreground)">
          Payment: cash on delivery ({formatCents(toCents(order.total))}).
        </p>
        {order.customerNote && <p className="mt-1 text-xs text-(--muted-foreground)">Your note: {order.customerNote}</p>}
      </div>

      <div className="rounded-2xl bg-white p-6 shadow-sm border border-gray-100">
        <h3 className="text-sm font-semibold text-(--primary-color) flex items-center gap-2 mb-3">
          <MapPin className="w-4 h-4" />
          Shipping Address
        </h3>
        <div className="text-sm text-(--primary-color) leading-relaxed">
          <p>{address.fullName} · {address.phone}</p>
          <p>{address.line1}{address.line2 ? `, ${address.line2}` : ""}</p>
          <p>{address.city}, {address.governorate} {address.postalCode}</p>
        </div>
      </div>
    </div>
  );
}
