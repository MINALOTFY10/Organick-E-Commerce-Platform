/** Turns the admin API DTOs into the types the admin pages use. */

import type { components } from "@/lib/api/schema";
import type { AdminProduct, AdminProductDetail } from "@/types/admin";
import { toPrices } from "./api-product-mapper";

type Schemas = components["schemas"];

export function toAdminProduct(dto: Schemas["AdminProductListItemDto"]): AdminProduct {
  return {
    id: dto.id,
    name: dto.name,
    slug: dto.slug,
    sku: dto.sku,
    imageUrl: dto.imageUrl || null,
    categoryId: dto.categoryId,
    categoryName: dto.categoryName,
    ...toPrices(dto.price, dto.compareAtPrice),
    stock: Number(dto.stockQuantity),
    isActive: dto.isActive,
  };
}

export function toAdminProductDetail({ isActive, product }: Schemas["AdminProductDetailDto"]): AdminProductDetail {
  const variant = product.variants.find((v) => v.isDefault) ?? product.variants[0];

  return {
    id: product.id,
    name: product.name,
    slug: product.slug,
    sku: variant?.sku ?? "",
    imageUrl: product.imageUrl || null,
    imageAltText: product.imageAltText,
    summary: product.summary,
    description: product.description,
    categoryId: product.categoryId,
    categoryName: product.categoryName,
    ...(variant ? toPrices(variant.price, variant.compareAtPrice) : { price: 0, salePrice: null }),
    stock: variant ? Number(variant.stockQuantity) : 0,
    isActive,
  };
}
