"use client";

import { useLang } from "@/lib/shop/use-lang";
import { Ink } from "@/components/paper/ink";
import { tornTop } from "@/components/paper/torn";
import { useOrder } from "./use-order";
import s from "./order-bar.module.css";

const EDGES = { "--sheet": tornTop(0.3, 61), "--ink": tornTop(0.3, 83, 0.45) } as React.CSSProperties;

/** Shows what the order costs so far. It appears with the first item. */
export function OrderBar() {
  const { lang, price, number } = useLang();
  const { count, subtotal, delivery, missing } = useOrder().totals;
  if (count === 0) return null;
  const ar = lang === "ar";
  return (
    <aside className={s.bar} aria-label={ar ? "طلبك" : "Your order"} role="status">
      <div className={s.sheet} style={EDGES} aria-hidden>
        <div className={s.lift}><div className={s.white} /></div>
        <Ink className={s.paper} eager />
      </div>
      <b className={s.count}>{number(count)}</b>
      <p>
        <strong>{price(subtotal)}</strong>{" "}
        <span>{missing > 0
          ? ar ? `ناقص ${price(missing)} على أقل طلب` : `${price(missing)} more to reach the minimum`
          : ar ? `والتوصيل ${price(delivery)}` : `plus ${price(delivery)} delivery`}</span>
      </p>
    </aside>
  );
}
