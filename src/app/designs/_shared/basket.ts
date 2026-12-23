/** Basket rules. Plain functions, so they can be tested without a browser. */

import { findProduct, type Product } from "./catalog";
import { DELIVERY_FEE, MINIMUM_ORDER } from "./delivery";

export type Basket = Record<string, number>;

export const MAX_PER_ITEM = 20;

/** What a first visit starts with, so every cart screen has something to show. */
export const SAMPLE_BASKET: Basket = {
  "free-range-eggs": 1,
  "whole-wheat-bread": 1,
  "fresh-cow-milk": 2,
  mangoes: 1,
};

export interface BasketLine {
  product: Product;
  quantity: number;
  total: number;
}

export interface BasketSummary {
  lines: BasketLine[];
  count: number;
  subtotal: number;
  saved: number;
  delivery: number;
  total: number;
  /** How much is still needed to reach the minimum order. */
  missing: number;
}

export function setQuantity(basket: Basket, slug: string, quantity: number): Basket {
  const next = { ...basket };
  const safe = Math.min(Math.max(Math.trunc(quantity), 0), MAX_PER_ITEM);
  if (safe === 0) delete next[slug];
  else next[slug] = safe;
  return next;
}

export function summarise(basket: Basket): BasketSummary {
  const lines = Object.entries(basket).flatMap(([slug, quantity]) => {
    const product = findProduct(slug);
    return product ? [{ product, quantity, total: product.price * quantity }] : [];
  });
  const subtotal = lines.reduce((sum, line) => sum + line.total, 0);
  const saved = lines.reduce((sum, { product, quantity }) => sum + ((product.was ?? product.price) - product.price) * quantity, 0);
  const delivery = lines.length ? DELIVERY_FEE : 0;

  return {
    lines,
    count: lines.reduce((sum, line) => sum + line.quantity, 0),
    subtotal,
    saved,
    delivery,
    total: subtotal + delivery,
    missing: Math.max(MINIMUM_ORDER - subtotal, 0),
  };
}
