"use client";

/** What is in the order, and where it goes. Kept in memory only: the real basket comes with the other screens. */

import { createContext, use, useState } from "react";
import { findProduct } from "../../_shared/catalog";
import { AREAS, type Area } from "../_map/cairo";
import { totalsOf, type Totals } from "./order";

const MOST = 20;

interface Order {
  area: Area;
  setArea: (id: string) => void;
  /** Prices of the wraps, in the order they were folded. */
  addWrap: (price: number) => void;
  removeLastWrap: () => void;
  quantityOf: (slug: string) => number;
  setQuantity: (slug: string, quantity: number) => void;
  totals: Totals;
}

const OrderContext = createContext<Order | null>(null);

export function OrderProvider({ children }: { children: React.ReactNode }) {
  const [areaId, setArea] = useState("dokki");
  const [wraps, setWraps] = useState<number[]>([]);
  const [items, setItems] = useState<Record<string, number>>({});

  const order: Order = {
    area: AREAS.find((area) => area.id === areaId) ?? AREAS[0],
    setArea,
    addWrap: (price) => setWraps((now) => [...now, price]),
    removeLastWrap: () => setWraps((now) => now.slice(0, -1)),
    quantityOf: (slug) => items[slug] ?? 0,
    setQuantity: (slug, quantity) => setItems((now) => ({ ...now, [slug]: Math.min(Math.max(quantity, 0), MOST) })),
    totals: totalsOf([
      ...wraps.map((price) => ({ price, quantity: 1 })),
      ...Object.entries(items).map(([slug, quantity]) => ({ price: findProduct(slug)?.price ?? 0, quantity })),
    ]),
  };
  return <OrderContext value={order}>{children}</OrderContext>;
}

export function useOrder(): Order {
  const order = use(OrderContext);
  if (!order) throw new Error("useOrder must be used inside OrderProvider");
  return order;
}
