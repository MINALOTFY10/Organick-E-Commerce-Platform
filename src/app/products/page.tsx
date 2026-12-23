import type { Metadata } from "next";
import { Suspense } from "react";
import { getCategories, getProducts, type ProductSortBy } from "@/lib/api/catalog";

import SectionHeader from "@/components/section-header";

export const metadata: Metadata = {
  title: "Shop",
  description:
    "Browse our full range of fresh, certified organic products. Filter by category, price, and more.",
  openGraph: {
    title: "Shop — Organick",
    description:
      "Browse our full range of fresh, certified organic products. Filter by category, price, and more.",
    type: "website",
  },
};
import ShopBannerImg from "@/../public/img/ShopBanner.png";
import LoadingPage from "@/components/ui/loading-page";
import ProductPageView from "./_components/products-page-view";

const MAX_PRICE_FILTER = 1000;

interface SearchParams {
  search?: string;
  category?: string;
  minPrice?: string;
  maxPrice?: string;
  sortBy?: string;
  page?: string;
}

async function ProductsSection({ params }: { params: SearchParams }) {
  const filters = {
    search: params.search || "",
    category: params.category || "all",
    minPrice: Number(params.minPrice) || 0,
    maxPrice: Number(params.maxPrice) || MAX_PRICE_FILTER,
    sortBy: (params.sortBy || "featured") as ProductSortBy,
  };
  const currentPage = Math.max(1, Math.trunc(Number(params.page)) || 1);

  const [result, categories] = await Promise.all([
    getProducts({
      search: filters.search,
      category: filters.category,
      // The slider limits mean "no limit", so they are not sent to the API.
      minPrice: filters.minPrice > 0 ? filters.minPrice : undefined,
      maxPrice: filters.maxPrice < MAX_PRICE_FILTER ? filters.maxPrice : undefined,
      sortBy: filters.sortBy,
      page: currentPage,
    }),
    getCategories(),
  ]);

  return (
    <ProductPageView
      products={result.products}
      categories={categories}
      totalPages={result.totalPages}
      currentPage={currentPage}
      filters={filters}
      // Favourites need the signed-in customer; they come back with API sign-in.
      favouritedIds={[]}
    />
  );
}

export default async function ProductsPage(props: { searchParams: Promise<SearchParams> }) {
  const params = await props.searchParams;
  const categoryTitle = params.category || "Our Collection";
  return (
    <>
      <SectionHeader img={ShopBannerImg} title={categoryTitle}/>
      <div className="w-full max-w-screen-2xl mx-auto px-2 sm:px-6 md:px-10 lg:px-20 mt-8 md:mt-11">
        <Suspense fallback={<LoadingPage />}>
          <ProductsSection params={params} />
        </Suspense>
      </div>
    </>
  );
}
