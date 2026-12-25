import { Suspense } from "react";
import { SpecificSkeletonPageLayout } from "@/components/ui/skeleton-components";
import AdminPageHeader from "@/app/(old)/admin/_components/admin-page-header";
import OrderFiltersProvider from "@/app/(old)/admin/orders/_components/order-filters-provider";
import OrderFiltersView from "@/app/(old)/admin/orders/_components/order-filters-view";
import OrderTableView from "@/app/(old)/admin/orders/_components/order-table-view";
import { getAdminOrders } from "@/lib/admin/orders";

async function OrdersSection() {
  const orders = await getAdminOrders();

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Order Management"
        subtitle={`Manage all your orders in one place. Total orders: ${orders.length}`}
        breadcrumb="Home › Orders"
      />
      <OrderFiltersView orders={orders} />
      <OrderTableView orders={orders} />
    </div>
  );
}

export default async function OrdersPage() {
  return (
    <OrderFiltersProvider>
      <Suspense fallback={<SpecificSkeletonPageLayout statsCards={0} tableRows={10} />}>
        <OrdersSection />
      </Suspense>
    </OrderFiltersProvider>
  );
}
