import { Suspense } from "react";
import { Plus } from "lucide-react";
import { SkeletonStatCards, SkeletonTablePage } from "@/components/ui/skeleton-components";
import { InventoryStatsView } from "./_components/inventory-stats-view";
import ProductTableView from "./_components/product-table-view";
import AdminPageHeader from "@/app/(old)/admin/_components/admin-page-header";
import { getAdminProducts, getCurrentCategories } from "@/lib/admin/catalog";
import { LOW_STOCK_THRESHOLD } from "@/lib/constants/inventory";
import ProductFiltersProvider from "./_components/product-filters-provider";
import ProductFiltersView from "./_components/product-filters-view";

async function InventoryStatsSection() {
  const products = await getAdminProducts();
  const stats = {
    totalProductsCount: products.length,
    inStock: products.filter((p) => p.stock > LOW_STOCK_THRESHOLD).length,
    lowStock: products.filter((p) => p.stock > 0 && p.stock <= LOW_STOCK_THRESHOLD).length,
    outOfStock: products.filter((p) => p.stock === 0).length,
  };
  return <InventoryStatsView stats={stats} />;
}

async function ProductTableSection() {
  return <ProductTableView products={await getAdminProducts()} />;
}

async function ProductToolbarSection() {
  return <ProductFiltersView categories={await getCurrentCategories()} />;
}

export default async function ProductsPage() {
  return (
    <div className="space-y-6">
      <ProductFiltersProvider>
        <AdminPageHeader
          title="Inventory Management"
          subtitle="Manage organic products and stock levels."
          breadcrumb="Home › Inventory"
          actionLabel="Add New Product"
          actionIcon={<Plus className="w-5 h-5" />}
          actionLink="/admin/products/new"
        />

        <Suspense fallback={<SkeletonStatCards count={4} />}>
          <InventoryStatsSection />
        </Suspense>

        <Suspense
          fallback={
            <SkeletonTablePage
              showStats={false}
              showFilters
              tableHeaders={["PRODUCT", "CATEGORY", "PRICE", "STOCK", "STATUS", "ACTIONS"]}
              tableColumns={[{ width: "w-48" }, { width: "w-24" }, { width: "w-16" }, { width: "w-12" }, { width: "w-20" }, { width: "w-20" }]}
            />
          }
        >
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 items-start">
            <div className="lg:col-span-1">
              <ProductToolbarSection />
            </div>
            <div className="lg:col-span-4">
              <ProductTableSection />
            </div>
          </div>
        </Suspense>
      </ProductFiltersProvider>
    </div>
  );
}
