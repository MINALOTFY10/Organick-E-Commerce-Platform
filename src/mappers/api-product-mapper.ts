/**
 * Turns API DTOs into the UI types.
 *
 * The API sends decimal EGP, where `price` is what the customer pays and
 * `compareAtPrice` is the higher "was" price. The UI works in integer piastres,
 * where `price` is the original price and `salePrice` the discounted one.
 */

import type { components } from "@/lib/api/schema";
import { toCents } from "@/lib/constants/currency";
import type { Product } from "@/types/product";
import type { ProductReviewItem } from "@/types/review";

type Schemas = components["schemas"];

export function toPrices(selling: number | string, compareAt: number | string | null) {
  return compareAt === null
    ? { price: toCents(selling), salePrice: null }
    : { price: toCents(compareAt), salePrice: toCents(selling) };
}

export function toProduct(dto: Schemas["ProductListItemDto"]): Product {
  return {
    id: dto.id,
    slug: dto.slug,
    name: dto.name,
    summary: dto.summary,
    description: "",
    ...toPrices(dto.startingPrice, dto.compareAtPrice),
    // The list only says whether the product can be bought, not how many are left.
    stock: dto.isInStock ? 1 : 0,
    defaultVariantId: dto.defaultVariantId,
    imageUrl: dto.imageUrl || null,
    categoryName: dto.categoryName,
    createdAt: new Date(dto.createdAt),
  };
}

export function toProductDetail(dto: Schemas["ProductDetailDto"]): Product {
  const variant = dto.variants.find((v) => v.isDefault) ?? dto.variants[0];

  return {
    id: dto.id,
    slug: dto.slug,
    name: dto.name,
    summary: dto.summary,
    description: dto.description,
    ...(variant ? toPrices(variant.price, variant.compareAtPrice) : { price: 0, salePrice: null }),
    stock: variant ? Number(variant.stockQuantity) : 0,
    defaultVariantId: variant?.id ?? null,
    imageUrl: dto.imageUrl || null,
    categoryName: dto.categoryName,
  };
}

export function toReview(dto: Schemas["ReviewDto"]): ProductReviewItem {
  return {
    id: dto.id,
    rating: Number(dto.rating),
    comment: dto.comment,
    status: "APPROVED",
    createdAt: new Date(dto.createdAt),
    userName: dto.authorName,
  };
}

export function toMyReview(dto: Schemas["MyReviewDto"], userName: string): ProductReviewItem {
  return {
    id: dto.id,
    rating: Number(dto.rating),
    comment: dto.comment,
    status: dto.status.toUpperCase() as ProductReviewItem["status"],
    createdAt: new Date(dto.createdAt),
    userName,
  };
}
