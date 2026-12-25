"use client";

import Link from "next/link";
import { Photo, Quantity } from "../../_shared/controls";
import { useShop } from "../../_shared/shop-provider";
import { BASE } from "../_ui/shell";
import { Sums } from "../_ui/sums";
import s from "../_ui/aubergine.module.css";

export default function Cart() {
  const { copy, basket, t, price } = useShop();

  if (basket.count === 0) {
    return (
      <div className={s.quiet}>
        <h1>{copy.yourBasket}</h1>
        <p>{copy.emptyBasket}</p>
        <Link href={BASE} className={s.primary}>{copy.startShopping}</Link>
      </div>
    );
  }

  return (
    <>
      <h1 className={s.pageTitle}>{copy.yourBasket}</h1>
      <div className={s.split}>
        <ul className={s.lines}>
          {basket.lines.map(({ product, total }) => (
            <li key={product.slug}>
              <Photo product={product} trim eager sizes="8rem" />
              <div>
                <Link href={`${BASE}/products/${product.slug}`}>{t(product.name)}</Link>
                <small>{t(product.size)}</small>
                <Quantity product={product} className={s.quantity} />
              </div>
              <span>{price(total)}</span>
            </li>
          ))}
        </ul>
        <aside>
          <Sums />
          <Link href={`${BASE}/checkout`} className={s.primary} aria-disabled={basket.missing > 0}>{copy.checkout}</Link>
        </aside>
      </div>
    </>
  );
}
