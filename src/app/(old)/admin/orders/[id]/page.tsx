import { Suspense } from "react";
import Link from "next/link";
import { ArrowLeft, MapPin, Package } from "lucide-react";
import { OrderStatusBadge, formatOrderDate } from "@/app/(old)/account/orders/_components/order-status";
import OrderLines from "@/app/(old)/account/orders/_components/order-lines";
import { UpdateOrderStatusButton } from "@/app/(old)/admin/orders/_components/update-order-status-button";
import { SkeletonPageLayout } from "@/components/ui/skeleton-components";
import { getAdminOrder } from "@/lib/admin/orders";

async function OrderSection({ params }: { params: Promise<{ id: string }> }) {
  const order = await getAdminOrder((await params).id);
  const address = order.shippingAddress;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center gap-4">
        <div className="flex items-center gap-4">
          <Link href="/admin/orders" aria-label="Back to orders" className="p-2 bg-[#244c40] hover:bg-emerald-500/20 rounded-lg">
            <ArrowLeft className="w-5 h-5 text-white" />
          </Link>
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-white">Order {order.orderNumber}</h2>
            <p className="text-slate-300 mt-1 text-sm flex items-center gap-2">
              Placed on {formatOrderDate(order.createdAt)}
              <OrderStatusBadge status={order.status} />
            </p>
          </div>
        </div>
        <div className="sm:ml-auto">
          <UpdateOrderStatusButton orderId={order.id} currentStatus={order.status} />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-2xl p-6">
          <h3 className="text-lg font-bold text-(--primary-color) mb-2 flex items-center gap-2">
            <Package className="w-5 h-5" />
            Items
          </h3>
          <OrderLines order={order} />
        </div>

        <div className="space-y-6">
          <div className="bg-[#1a3d32] rounded-2xl border border-[#2a4d42] p-6">
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <MapPin className="w-5 h-5" />
              Deliver to
            </h3>
            <div className="space-y-1 text-slate-300">
              <p className="font-semibold text-white">{address.fullName}</p>
              <p>{address.phone}</p>
              <p>{address.line1}</p>
              {address.line2 && <p>{address.line2}</p>}
              <p>
                {address.city}, {address.governorate} {address.postalCode}
              </p>
            </div>
          </div>

          <div className="bg-[#1a3d32] rounded-2xl border border-[#2a4d42] p-6 text-slate-300 space-y-2">
            <p>Payment: {order.paymentMethod === "CashOnDelivery" ? "Cash on delivery" : order.paymentMethod}</p>
            {order.customerNote && <p>Customer note: {order.customerNote}</p>}
          </div>
        </div>
      </div>
    </div>
  );
}

export default async function OrderDetailPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<SkeletonPageLayout showHeader headerWithButton={false} sidebarCards={2} mainCards={1} showTable={false} formFields={3} />}>
      <OrderSection params={params} />
    </Suspense>
  );
}
