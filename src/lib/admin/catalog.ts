/** Admin reads of products and categories (server side only). */

import { cache } from "react";
import { notFound } from "next/navigation";
import { ApiError, apiSend } from "@/lib/api/client";
import type { components } from "@/lib/api/schema";
import { authedSend } from "@/lib/session/authed-send";
import { toAdminProduct, toAdminProductDetail } from "@/mappers/api-admin-mapper";
import type { AdminCategory, AdminProduct, AdminProductDetail } from "@/types/admin";
import { getAllPages } from "./paged";

type Schemas = components["schemas"];

export const getAdminProducts = cache(async (): Promise<AdminProduct[]> => {
  const items = await getAllPages<Schemas["AdminProductListItemDto"]>("/api/v{version}/admin/products");
  return items.map(toAdminProduct);
});

export async function getAdminProduct(id: string): Promise<AdminProductDetail> {
  try {
    const dto = await authedSend<Schemas["AdminProductDetailDto"]>("GET", "/api/v{version}/admin/products/{id}", {
      params: { id },
    });
    return toAdminProductDetail(dto);
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) notFound();
    throw error;
  }
}

/** Categories as they are right now (the shop's copy is cached for a few minutes). */
export const getCurrentCategories = cache(() =>
  apiSend<Schemas["CategoryDto"][]>("GET", "/api/v{version}/Categories"),
);

export async function getAdminCategories(): Promise<AdminCategory[]> {
  const [categories, products] = await Promise.all([getCurrentCategories(), getAdminProducts()]);

  return categories.map((category) => ({
    id: category.id,
    name: category.name,
    slug: category.slug,
    description: category.description,
    productCount: products.filter((product) => product.categoryId === category.id).length,
  }));
}
