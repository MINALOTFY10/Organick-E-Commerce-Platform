"use client";

import { useEffect } from "react";
import { ButtonLink } from "@/components/form/button";
import { OrderSheet, type ShownOrder } from "@/components/order/order-sheet";
import { CASH } from "@/components/order/say";
import { useShop } from "@/components/shop/shop-provider";
import { useOrder } from "@/components/shop/use-order";
import type { Text } from "@/lib/shop/lang";
import { useLang } from "@/lib/shop/use-lang";

const SAY = {
  title: { en: "We got it!", ar: "وصلنا طلبك!" },
  more: { en: "More food", ar: "كمان أكل" },
} satisfies Record<string, Text>;

/** The order is placed: the orange rolls to the door of the visitor, and under the map is what they ordered. */
export function Thanks({ order }: { order: ShownOrder }) {
  const { t } = useLang();
  const { basket, areas } = useShop();
  const { setArea } = useOrder();
  // The shop emptied the basket with the order, and this page does not know that yet
  useEffect(() => basket.refresh(), [basket]);

  const place = areas.find(({ id }) => id === order.area)?.id;
  // The top bar shows the same area as the map
  useEffect(() => { if (place) setArea(place); }, [place, setArea]);
  return (
    <OrderSheet {...order} title={SAY.title} rolls>
      <p>{t(CASH)}</p>
      <ButtonLink href="/products" kind="second">{t(SAY.more)}</ButtonLink>
    </OrderSheet>
  );
}
