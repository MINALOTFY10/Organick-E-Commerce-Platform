"use client";

import { useShop } from "../../_shared/shop-provider";
import { useOrder } from "./order-provider";
import s from "./order-bar.module.css";

/** Shows what the order costs so far. It appears with the first item. */
export function OrderBar() {
  const { lang, price, number } = useShop();
  const { count, subtotal, delivery, missing } = useOrder().totals;
  if (count === 0) return null;
  const ar = lang === "ar";
  return (
    <aside className={s.bar} aria-label={ar ? "طلبك" : "Your order"} role="status">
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
