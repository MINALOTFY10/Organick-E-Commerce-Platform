"use client";

import { useEffect } from "react";
import { ButtonLink } from "@/components/form/button";
import { DeliveryMap } from "@/components/map/delivery-map";
import { type OrderLine, Lines } from "@/components/order/lines";
import { Amounts } from "@/components/order/sum";
import { Ink } from "@/components/paper/ink";
import { Laid } from "@/components/paper/laid";
import { useShop } from "@/components/shop/shop-provider";
import { useOrder } from "@/components/shop/use-order";
import type { Text } from "@/lib/shop/lang";
import { useLang } from "@/lib/shop/use-lang";
import s from "./thanks.module.css";

const SAY = {
  title: { en: "We got it!", ar: "وصلنا طلبك!" },
  number: { en: "Order", ar: "طلب رقم" },
  cash: { en: "Keep the cash ready. You pay at the door.", ar: "جهّز الكاش. هتدفع على الباب." },
  more: { en: "More food", ar: "كمان أكل" },
} satisfies Record<string, Text>;

interface ThanksProps { number: string; area: string | null; street: string; subtotal: number; delivery: number; lines: OrderLine[] }

/** The order is placed: the orange rolls to the door of the visitor, and under the map is what they ordered. */
export function Thanks({ number, area, street, subtotal, delivery, lines }: ThanksProps) {
  const { t } = useLang();
  const { basket, areas } = useShop();
  const { setArea } = useOrder();
  // The shop emptied the basket with the order, and this page does not know that yet
  useEffect(() => basket.refresh(), [basket]);

  const to = areas.find(({ id }) => id === area), place = to?.id;
  // The top bar shows the same area as the map
  useEffect(() => { if (place) setArea(place); }, [place, setArea]);
  const facts = (
    <div className={s.facts} data-ground="pink">
      <div className={s.words}>
        <p className={s.number}>{t(SAY.number)} <b dir="ltr">{number}</b></p>
        <p><bdi>{street}</bdi></p>
        <p>{t(SAY.cash)}</p>
        <ButtonLink href="/products" kind="second">{t(SAY.more)}</ButtonLink>
      </div>
      <div><Lines lines={lines} /><Amounts subtotal={subtotal} delivery={delivery} /></div>
    </div>
  );
  return (
    <>
      <div className={s.title}><Ink className={s.blue} eager /><h1>{t(SAY.title)}</h1></div>
      <Laid seed={3} lean={1}>
        {to ? <DeliveryMap to={to}>{facts}</DeliveryMap> : <div className={s.plain}><Ink className={s.pink} />{facts}</div>}
      </Laid>
    </>
  );
}
