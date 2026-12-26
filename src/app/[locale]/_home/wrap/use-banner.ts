"use client";

import { useSyncExternalStore } from "react";
import { orderStore } from "@/components/shop/order-store";
import { WRAPS } from "./wraps";

const change = (banner: Partial<ReturnType<typeof orderStore.read>["banner"]>) =>
  orderStore.change((order) => ({ ...order, banner: { ...order.banner, ...banner } }));
const choose = (wrap: string) => change({ wrap, folded: false });
const fold = (folded: boolean) => change({ folded });

/** The breakfast that is chosen in the main banner, and if its paper is folded. The makers below show who made it. */
export function useBanner() {
  const { banner } = useSyncExternalStore(orderStore.subscribe, orderStore.read, orderStore.readOnServer);
  return { wrap: WRAPS.find(({ id }) => id === banner.wrap) ?? WRAPS[0], folded: banner.folded, choose, fold };
}
