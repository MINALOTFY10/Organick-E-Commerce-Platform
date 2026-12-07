"use client";

import { ProductTable } from "./product-table";
import { useMemo } from "react";
import { MAX_PRICE_FILTER, useProductFilters } from "./product-filters-provider";
import type { AdminProduct } from "@/types/admin";

export default function ProductTableView({ products }: { products: AdminProduct[] }) {
  const { search, category, price } = useProductFilters();

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = category === "all" || p.categoryName === category;
      // The slider's last position means "no upper limit".
      const matchesPrice =
        p.price >= price[0] * 100 && (price[1] >= MAX_PRICE_FILTER || p.price <= price[1] * 100);
      return matchesSearch && matchesCategory && matchesPrice;
    });
  }, [products, search, category, price]);

  return <ProductTable products={filteredProducts} />;
}
