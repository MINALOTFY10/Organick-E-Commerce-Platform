"use client";

import { useSyncExternalStore } from "react";
import { totalsOf } from "./order";
import { orderStore } from "./order-store";
import { useShop } from "./shop-provider";

/** The most of one product in an order. */
const MOST = 20;

const setArea = (area: string) => orderStore.change((order) => ({ ...order, area }));

/** What is in the order, and where it goes. */
export function useOrder() {
  const { basket, goods, areas, fee, minimum } = useShop();
  const { area } = useSyncExternalStore(orderStore.subscribe, orderStore.read, orderStore.readOnServer);
  const { lines, problem, shop } = useSyncExternalStore(basket.subscribe, basket.read, basket.readOnServer);
  return {
    area: areas.find(({ id }) => id === area) ?? areas[0],
    setArea,
    lines,
    /** Asks the shop again what is in the basket. */
    refresh: basket.refresh,
    /** If the shop has told what is in the basket. */
    shop,
    quantityOf: (slug: string) => lines.find((line) => line.slug === slug)?.quantity ?? 0,
    setQuantity: (slug: string, quantity: number) =>
      basket.set({ slug, quantity: Math.min(Math.max(quantity, 0), MOST), price: goods[slug]?.price ?? 0, available: true }),
    /** Takes everything out that the shop does not have any more. */
    takeOutTheGone: () => lines.filter(({ available }) => !available).forEach((line) => basket.set({ ...line, quantity: 0 })),
    totals: totalsOf(lines, fee, minimum),
    /** Why the last change did not work. It goes away by itself. */
    problem,
  };
}
