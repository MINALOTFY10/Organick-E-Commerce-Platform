"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { AREAS, type Area } from "@/components/map/cairo";
import type { ShopData } from "@/lib/shop/shop-data";
import { type Basket, type BasketServer, createBasket, shopServer } from "./basket";

interface Shop extends Omit<ShopData, "areas"> { areas: Area[]; basket: Basket }

const ShopContext = createContext<Shop | null>(null);

/** Gives every part of the page what the shop knows, and one basket. */
export function ShopProvider({ data, server = shopServer, children }: { data: ShopData; server?: BasketServer; children: React.ReactNode }) {
  const [basket] = useState(() => createBasket(server));
  const shop = useMemo(() => ({
    ...data,
    basket,
    // The map keeps the drawing of each area. The name and the time are from the shop
    areas: data.areas.flatMap((area) => {
      const drawing = AREAS.find(({ id }) => id === area.id);
      return drawing ? [{ ...drawing, ...area }] : [];
    }),
  }), [data, basket]);

  useEffect(() => {
    basket.refresh();
    // The browser can bring back a page as it was, but the basket may have changed on the page after it
    const back = (event: PageTransitionEvent) => { if (event.persisted) basket.refresh(); };
    window.addEventListener("pageshow", back);
    return () => window.removeEventListener("pageshow", back);
  }, [basket]);

  return <ShopContext value={shop}>{children}</ShopContext>;
}

export function useShop(): Shop {
  const shop = useContext(ShopContext);
  if (!shop) throw new Error("useShop needs a ShopProvider around it.");
  return shop;
}
