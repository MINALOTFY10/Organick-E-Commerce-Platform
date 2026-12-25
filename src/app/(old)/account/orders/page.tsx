import Link from "next/link";
import { ShoppingBag, ChevronRight, Package, ArrowRight } from "lucide-react";
import { getMyOrders } from "@/lib/account/account";
import { formatCents, toCents } from "@/lib/constants/currency";
import { formatOrderDate, OrderStatusBadge } from "./_components/order-status";
import { ReorderButton } from "./_components/reorder-button";

interface OrdersPageProps {
  searchParams: Promise<{ page?: string }>;
}

export default async function OrdersPage({ searchParams }: OrdersPageProps) {
  const { page } = await searchParams;
  const currentPage = Math.max(1, Math.trunc(Number(page)) || 1);
  const result = await getMyOrders(currentPage);
  const totalCount = Number(result.totalCount);
  const totalPages = Number(result.totalPages);

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-gray-100 bg-white p-5 md:p-6 shadow-sm">
        <h2 className="text-xl font-bold text-gray-900">Order History</h2>
        <p className="text-sm text-gray-500 mt-1">
          {totalCount === 0 ? "You haven't placed any orders yet." : `Showing ${result.items.length} of ${totalCount} orders.`}
        </p>
      </div>

      {result.items.length === 0 ?
        <div className="rounded-3xl bg-white p-12 shadow-sm border border-gray-100 flex flex-col items-center text-center">
          <ShoppingBag className="w-8 h-8 text-gray-400 mb-5" />
          <h3 className="font-semibold text-gray-900 text-lg">No orders yet</h3>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 mt-8 bg-gray-900 text-white px-6 py-3 rounded-xl text-sm font-semibold hover:bg-gray-800 transition-colors"
          >
            Start Shopping <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      : <div className="space-y-4">
          {result.items.map((order) => (
            <div key={order.id} className="flex items-center rounded-2xl bg-white shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <Link href={`/account/orders/${order.id}`} className="flex items-center gap-4 flex-1 min-w-0 p-5">
                <div className="bg-gray-50 p-3.5 rounded-xl shrink-0">
                  <Package className="w-5 h-5 text-gray-700" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 flex-wrap">
                    <span className="text-sm font-bold text-gray-900">{order.orderNumber}</span>
                    <OrderStatusBadge status={order.status} />
                  </div>
                  <p className="text-xs text-gray-500 mt-1.5">
                    {formatOrderDate(order.createdAt)} · {Number(order.itemCount)} item{Number(order.itemCount) === 1 ? "" : "s"}
                  </p>
                </div>
                <p className="text-sm font-bold text-gray-900 shrink-0">{formatCents(toCents(order.total))}</p>
                <ChevronRight className="w-5 h-5 text-gray-300 shrink-0" />
              </Link>
              <div className="pr-5 shrink-0">
                <ReorderButton orderId={order.id} compact />
              </div>
            </div>
          ))}
        </div>
      }

      {totalPages > 1 && (
        <nav aria-label="Order pages" className="flex items-center justify-center gap-4 text-sm font-medium">
          {currentPage > 1 && <Link href={`/account/orders?page=${currentPage - 1}`}>Previous</Link>}
          <span className="text-gray-500">Page {currentPage} of {totalPages}</span>
          {currentPage < totalPages && <Link href={`/account/orders?page=${currentPage + 1}`}>Next</Link>}
        </nav>
      )}
    </div>
  );
}
