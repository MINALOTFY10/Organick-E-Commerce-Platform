"use client";

import { useShop } from "../../_shared/shop-provider";
import s from "./shelf.module.css";

/** Totals, printed like the till slip. */
export function Receipt({ children }: { children?: React.ReactNode }) {
  const { copy, basket, price } = useShop();
  return (
    <aside className={s.receipt}>
      <dl>
        <div><dt>{copy.subtotal}</dt><dd>{price(basket.subtotal)}</dd></div>
        <div><dt>{copy.delivery}</dt><dd>{price(basket.delivery)}</dd></div>
        {basket.saved > 0 && <div data-good><dt>{copy.saved}</dt><dd>{price(basket.saved)}</dd></div>}
        <div data-total><dt>{copy.total}</dt><dd>{price(basket.total)}</dd></div>
      </dl>
      <p className={s.minimum}>{basket.missing ? copy.toMinimum(price(basket.missing)) : copy.reachedMinimum}</p>
      {children}
    </aside>
  );
}
