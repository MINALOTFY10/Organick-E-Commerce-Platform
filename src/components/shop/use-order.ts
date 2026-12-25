"use client";

import { useSyncExternalStore } from "react";
import { AREAS } from "@/components/map/cairo";
import { findProduct } from "@/lib/shop/catalog";
import { totalsOf } from "./order";
import { orderStore } from "./order-store";

const MOST = 20;

const { change } = orderStore;
const setArea = (area: string) => change((order) => ({ ...order, area }));
const addWrap = (price: number) => change((order) => ({ ...order, wraps: [...order.wraps, price] }));
const removeLastWrap = () => change((order) => ({ ...order, wraps: order.wraps.slice(0, -1) }));
const setQuantity = (slug: string, quantity: number) =>
  change((order) => ({ ...order, items: { ...order.items, [slug]: Math.min(Math.max(quantity, 0), MOST) } }));

/** What is in the order, and where it goes. */
export function useOrder() {
  const { area, wraps, items } = useSyncExternalStore(orderStore.subscribe, orderStore.read, orderStore.readOnServer);
  return {
    area: AREAS.find(({ id }) => id === area) ?? AREAS[0],
    setArea,
    addWrap,
    removeLastWrap,
    quantityOf: (slug: string) => items[slug] ?? 0,
    setQuantity,
    totals: totalsOf([
      ...wraps.map((price) => ({ price, quantity: 1 })),
      ...Object.entries(items).map(([slug, quantity]) => ({ price: findProduct(slug)?.price ?? 0, quantity })),
    ]),
  };
}
