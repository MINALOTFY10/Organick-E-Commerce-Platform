"use client";

import { useShop } from "../../_shared/shop-provider";
import s from "./street.module.css";

export function Sums() {
  const { copy, basket, price, t, area } = useShop();
  return (
    <dl className={s.sums}>
      <div><dt>{copy.subtotal}</dt><dd>{price(basket.subtotal)}</dd></div>
      <div><dt>{copy.delivery}{copy.comma}{t(area.name)}</dt><dd>{price(basket.delivery)}</dd></div>
      {basket.saved > 0 && <div><dt>{copy.saved}</dt><dd>{price(basket.saved)}</dd></div>}
      <div data-total><dt>{copy.total}</dt><dd>{price(basket.total)}</dd></div>
    </dl>
  );
}
