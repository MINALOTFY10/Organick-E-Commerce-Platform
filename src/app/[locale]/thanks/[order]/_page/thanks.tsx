"use client";

import { useEffect } from "react";
import { ButtonLink } from "@/components/form/button";
import { OrderSheet, type ShownOrder } from "@/components/order/order-sheet";
import { CASH } from "@/components/order/say";
import { useLiveStatus } from "@/components/order/use-live-status";
import { useShop } from "@/components/shop/shop-provider";
import { useOrder } from "@/components/shop/use-order";
import { opensLater } from "@/lib/shop/hours";
import type { Text } from "@/lib/shop/lang";
import { useLang } from "@/lib/shop/use-lang";

const SAY = {
  title: { en: "We got it!", ar: "وصلنا طلبك!" },
  more: { en: "More food", ar: "كمان أكل" },
} satisfies Record<string, Text>;

/** The order is placed: the orange rolls to the door of the visitor, and under the map is what they ordered. */
export function Thanks({ id, order }: { id: string; order: ShownOrder }) {
  const { t } = useLang();
  const { basket, areas, open, hours } = useShop();
  const { setArea } = useOrder();
  // As soon as the shop wraps it, the page of the order takes over
  useLiveStatus(id, "Pending");
  // The shop emptied the basket with the order, and this page does not know that yet
  useEffect(() => basket.refresh(), [basket]);

  const place = areas.find(({ id }) => id === order.area)?.id;
  // The top bar shows the same area as the map
  useEffect(() => { if (place) setArea(place); }, [place, setArea]);
  return (
    <OrderSheet {...order} title={SAY.title} rolls>
      {!open && <p>{t(opensLater(hours.opens))}</p>}
      <p>{t(CASH)}</p>
      <ButtonLink href="/products" kind="second">{t(SAY.more)}</ButtonLink>
    </OrderSheet>
  );
}
