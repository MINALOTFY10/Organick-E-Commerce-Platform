/** Public catalog reads: categories, products and approved reviews. */

import { cache } from "react";
import { apiGet, apiGetOrNull } from "./client";
import { toProduct, toProductDetail, toReview } from "@/mappers/api-product-mapper";
import type { Product } from "@/types/product";
import type { ProductReviewItem, ProductReviewSummary } from "@/types/review";

export type ProductSortBy = "featured" | "price_asc" | "price_desc" | "name_asc";

export interface ProductFilters {
  search?: string;
  /** Category name or slug, as it appears in the `?category=` URL parameter. */
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  sortBy?: ProductSortBy;
  page?: number;
  pageSize?: number;
}

export interface ProductPage {
  products: Product[];
  totalPages: number;
  totalCount: number;
}

const CATEGORY_REVALIDATE_SECONDS = 300;

const SORT_ORDER = {
  featured: "Newest",
  price_asc: "PriceAsc",
  price_desc: "PriceDesc",
  name_asc: "NameAsc",
} as const;

export const getCategories = cache(async () => {
  const categories = await apiGet("/api/v{version}/Categories", {
    revalidate: CATEGORY_REVALIDATE_SECONDS,
  });
  return categories.map(({ id, name, slug }) => ({ id, name, slug }));
});

async function findCategoryId(nameOrSlug: string): Promise<string | undefined> {
  const wanted = nameOrSlug.trim().toLowerCase();
  const categories = await getCategories();
  return categories.find((c) => c.name.toLowerCase() === wanted || c.slug === wanted)?.id;
}

export async function getProducts(filters: ProductFilters = {}): Promise<ProductPage> {
  const { search, category, minPrice, maxPrice, sortBy = "featured", page = 1, pageSize = 24 } = filters;

  let categoryId: string | undefined;
  if (category && category !== "all") {
    categoryId = await findCategoryId(category);
    // An unknown category must show nothing, not the whole catalog.
    if (!categoryId) return { products: [], totalPages: 0, totalCount: 0 };
  }

  const result = await apiGet("/api/v{version}/Products", {
    query: {
      categoryId,
      searchTerm: search,
      minPrice,
      maxPrice,
      sortBy: SORT_ORDER[sortBy] ?? SORT_ORDER.featured,
      page,
      pageSize,
    },
  });

  return {
    products: result.items.map(toProduct),
    totalPages: Number(result.totalPages),
    totalCount: Number(result.totalCount),
  };
}

export const getProductBySlug = cache(async (slug: string): Promise<Product | null> => {
  const dto = await apiGetOrNull("/api/v{version}/Products/{slug}", { params: { slug } });
  return dto ? toProductDetail(dto) : null;
});

export async function getRelatedProducts(product: Product, take = 4): Promise<Product[]> {
  const { products } = await getProducts({ category: product.categoryName, pageSize: take + 1 });
  return products.filter((p) => p.id !== product.id).slice(0, take);
}

/** The newest `takePerCategory` products of each named category. */
export async function getProductsByCategoryNames(
  categoryNames: string[],
  takePerCategory: number,
): Promise<Product[]> {
  const pages = await Promise.all(
    categoryNames.map((category) => getProducts({ category, pageSize: takePerCategory })),
  );
  return pages.flatMap((p) => p.products);
}

export async function getProductReviews(productId: string): Promise<ProductReviewItem[]> {
  const result = await apiGet("/api/v{version}/products/{productId}/reviews", {
    params: { productId },
  });
  return result.items.map(toReview);
}

export async function getReviewSummary(productId: string): Promise<ProductReviewSummary> {
  const summary = await apiGet("/api/v{version}/products/{productId}/reviews/summary", {
    params: { productId },
  });
  return {
    averageRating: Number(summary.averageRating),
    totalReviews: Number(summary.reviewCount),
  };
}
