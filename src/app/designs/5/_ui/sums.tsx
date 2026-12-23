"use client";

import { useShop } from "../../_shared/shop-provider";
import s from "./aubergine.module.css";

export function Sums() {
  const { copy, basket, price } = useShop();
  return (
    <div>
      <p className={s.total}><span>{copy.total}</span>{price(basket.total)}</p>
      <dl className={s.sums}>
        <div><dt>{copy.subtotal}</dt><dd>{price(basket.subtotal)}</dd></div>
        <div><dt>{copy.delivery}</dt><dd>{price(basket.delivery)}</dd></div>
        {basket.saved > 0 && <div><dt>{copy.saved}</dt><dd>{price(basket.saved)}</dd></div>}
      </dl>
      {basket.missing > 0 && <p className={s.notice}>{copy.toMinimum(price(basket.missing))}</p>}
    </div>
  );
}
