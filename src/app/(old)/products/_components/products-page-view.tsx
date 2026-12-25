"use client";

import { useRouter, usePathname, useSearchParams } from "next/navigation";
import ProductGrid from "@/app/(old)/products/_components/product-grid";
import ProductPagination from "@/app/(old)/products/_components/product-pagination";
import { Product } from "@/types/product";

interface Props {
  products: Product[];
  totalPages: number;
  currentPage: number;
}

export default function ProductPageView({ products, totalPages, currentPage }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const goToPage = (page: number) => {
    const params = new URLSearchParams(searchParams.toString());
    if (page === 1) params.delete("page");
    else params.set("page", String(page));
    const query = params.toString();
    router.push(query ? `${pathname}?${query}` : pathname);
  };

  return (
    <div className="space-y-10">
      <ProductGrid products={products} />
      {totalPages > 1 && <ProductPagination page={currentPage} totalPages={totalPages} onChange={goToPage} />}
    </div>
  );
}
