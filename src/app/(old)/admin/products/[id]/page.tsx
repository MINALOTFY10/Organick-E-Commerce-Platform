import { Suspense } from "react";
import Link from "next/link";
import { ArrowLeft, Edit, Tag } from "lucide-react";
import { SkeletonPageLayout } from "@/components/ui/skeleton-components";
import { getAdminProduct } from "@/lib/admin/catalog";
import { getReviewSummary } from "@/lib/api/catalog";
import { formatCents } from "@/lib/constants/currency";
import { LOW_STOCK_THRESHOLD } from "@/lib/constants/inventory";
import { ProductVisibilityButton } from "../_components/product-visibility-button";

function stockHealth(stock: number) {
  if (stock === 0) return { label: "Out of Stock", color: "text-red-400" };
  if (stock <= LOW_STOCK_THRESHOLD) return { label: "Low Stock", color: "text-yellow-400" };
  return { label: "In Stock", color: "text-[#00ff7f]" };
}

function Fact({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="text-sm text-gray-400 mb-1">{label}</p>
      <div className="text-white">{children}</div>
    </div>
  );
}

async function ProductSection({ params }: { params: Promise<{ id: string }> }) {
  const product = await getAdminProduct((await params).id);
  const reviews = await getReviewSummary(product.id).catch(() => null);
  const health = stockHealth(product.stock);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Link href="/admin/products" className="p-2 hover:bg-[#1a3d32] rounded-lg transition-colors">
            <ArrowLeft className="w-5 h-5 text-gray-400" />
          </Link>
          <div>
            <p className="text-sm text-gray-400 mb-1">Home › Inventory › Product Details</p>
            <h2 className="text-3xl font-bold text-white">{product.name}</h2>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <ProductVisibilityButton productId={product.id} isActive={product.isActive} />
          <Link
            href={`/admin/products/${product.id}/edit`}
            className="flex items-center gap-2 bg-[#00ff7f] text-black px-6 py-3 rounded-xl hover:bg-[#00ff7f]/90 transition-all font-medium"
          >
            <Edit className="w-5 h-5" />
            Edit Product
          </Link>
        </div>
      </div>

      <div className="bg-[#1a3d32] rounded-xl border border-[#2a4d42] p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="relative aspect-square max-w-md rounded-lg overflow-hidden bg-[#0f2920]">
            {product.imageUrl ?
              <img src={product.imageUrl} alt={product.imageAltText} className="object-cover w-full h-full" />
            : <div className="w-full h-full flex items-center justify-center text-gray-500">No Image</div>}
          </div>

          <div className="space-y-4">
            <Fact label="Category">
              <span className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#00ff7f]/20 text-[#00ff7f] rounded-lg">
                <Tag className="w-4 h-4" />
                {product.categoryName}
              </span>
            </Fact>
            <Fact label="Price">
              <p className="text-2xl font-bold text-[#00ff7f]">{formatCents(product.salePrice ?? product.price)}</p>
              {product.salePrice !== null && (
                <p className="text-sm text-gray-500 line-through">{formatCents(product.price)}</p>
              )}
            </Fact>
            <Fact label="Stock">
              <p className={`text-2xl font-bold ${health.color}`}>{product.stock}</p>
              <p className="text-sm text-gray-400">{health.label}</p>
            </Fact>
            <Fact label="Visibility">{product.isActive ? "Visible in the shop" : "Hidden from the shop"}</Fact>
            {reviews && <Fact label="Approved reviews">{reviews.totalReviews}</Fact>}
            <Fact label="SKU">
              <span className="font-mono text-sm break-all">{product.sku}</span>
            </Fact>
          </div>
        </div>
      </div>

      <div className="bg-[#1a3d32] rounded-xl border border-[#2a4d42] p-6">
        <h3 className="text-xl font-bold text-white mb-4">Description</h3>
        <p className="text-gray-400 mb-3">{product.summary}</p>
        <p className="text-gray-300 leading-relaxed whitespace-pre-line">{product.description}</p>
      </div>
    </div>
  );
}

export default async function SingleProductPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense
      fallback={<SkeletonPageLayout showHeader headerWithButton showBreadcrumb mainCards={2} showImage formFields={4} />}
    >
      <ProductSection params={params} />
    </Suspense>
  );
}
