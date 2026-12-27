"use client";

import { DeliveryMap } from "@/components/map/delivery-map";
import { type OrderLine, Lines } from "@/components/order/lines";
import { Amounts } from "@/components/order/sum";
import { Ink } from "@/components/paper/ink";
import { Laid } from "@/components/paper/laid";
import { useShop } from "@/components/shop/shop-provider";
import type { Text } from "@/lib/shop/lang";
import { useLang } from "@/lib/shop/use-lang";
import s from "./order-sheet.module.css";

const ORDER: Text = { en: "Order", ar: "طلب رقم" };

/** One order, as the pages show it. */
export interface ShownOrder { number: string; area: string | null; street: string; subtotal: number; delivery: number; lines: OrderLine[] }

interface OrderSheetProps extends ShownOrder {
  title: Text;
  /** The food is on its way: the orange rolls to the door. */
  rolls?: boolean;
  /** The food has left the shop. */
  left?: boolean;
  /** Stands under the number: what the customer should know, and can do. */
  children: React.ReactNode;
}

/** An order on one page: how it is in giant words, the way on the map, and what is in it. */
export function OrderSheet({ title, rolls, left, number, area, street, subtotal, delivery, lines, children }: OrderSheetProps) {
  const { t } = useLang();
  const to = useShop().areas.find(({ id }) => id === area);
  const facts = (
    <div className={s.facts} data-ground="pink">
      <div className={s.words}>
        <p className={s.number}>{t(ORDER)} <b dir="ltr">{number}</b></p>
        <p><bdi>{street}</bdi></p>
        {children}
      </div>
      <div><Lines lines={lines} /><Amounts subtotal={subtotal} delivery={delivery} /></div>
    </div>
  );
  return (
    <>
      <div className={s.title}><Ink className={s.blue} eager /><h1 aria-live="polite">{t(title)}</h1></div>
      <Laid seed={3} lean={1}>
        {to && rolls ? <DeliveryMap to={to} left={left}>{facts}</DeliveryMap> : <div className={s.plain}><Ink className={s.pink} />{facts}</div>}
      </Laid>
    </>
  );
}
