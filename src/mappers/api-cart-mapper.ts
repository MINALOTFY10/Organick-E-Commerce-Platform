/** Turns the API cart (decimal EGP) into the UI cart (integer piastres). */

import type { components } from "@/lib/api/schema";
import { toCents } from "@/lib/constants/currency";

export interface CartLineView {
  variantId: string;
  name: string;
  nameAr?: string | null;
  slug: string;
  imageUrl: string | null;
  unitPrice: number;
  quantity: number;
  /** False when the product was withdrawn or there is not enough stock. */
  isAvailable: boolean;
}

export interface CartView {
  items: CartLineView[];
  itemCount: number;
  subtotal: number;
  shipping: number;
  total: number;
}

export const EMPTY_CART: CartView = { items: [], itemCount: 0, subtotal: 0, shipping: 0, total: 0 };

export function toCart(dto: components["schemas"]["CartDto"]): CartView {
  return {
    items: dto.items.map((item) => ({
      variantId: item.variantId,
      name: item.productName,
      nameAr: item.productNameAr,
      slug: item.slug,
      imageUrl: item.imageUrl || null,
      unitPrice: toCents(item.unitPrice),
      quantity: Number(item.quantity),
      isAvailable: item.isAvailable,
    })),
    itemCount: Number(dto.itemCount),
    subtotal: toCents(dto.subtotal),
    shipping: toCents(dto.shippingFee),
    total: toCents(dto.total),
  };
}
