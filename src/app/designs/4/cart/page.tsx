"use client";

import Link from "next/link";
import { Photo, Quantity } from "../../_shared/controls";
import { useShop } from "../../_shared/shop-provider";
import { Sums } from "../_ui/sums";
import { BASE, TONES } from "../_ui/tones";
import s from "../_ui/poster.module.css";

export default function Cart() {
  const { copy, basket, t, price } = useShop();

  if (basket.count === 0) {
    return (
      <div className={s.message} data-tone="sky">
        <h1>{copy.yourBasket}</h1>
        <p>{copy.emptyBasket}</p>
        <Link href={BASE} className={s.primary}>{copy.startShopping}</Link>
      </div>
    );
  }

  return (
    <div className={s.cart}>
      <section className={s.tickets} data-tone="ink">
        <h1>{copy.yourBasket}</h1>
        <ul>
          {basket.lines.map(({ product, total }) => (
            <li key={product.slug}>
              <span className={s.stub} data-tone={TONES[product.category]}><span><Photo product={product} eager sizes="6rem" /></span></span>
              <div>
                <Link href={`${BASE}/products/${product.slug}`}>{t(product.name)}</Link>
                <small>{t(product.size)}</small>
                <Quantity product={product} className={s.quantity} />
              </div>
              <b>{price(total)}</b>
            </li>
          ))}
        </ul>
      </section>
      <aside className={s.totalPanel} data-tone="mango">
        <Sums />
        <Link href={`${BASE}/checkout`} className={s.primary} aria-disabled={basket.missing > 0}>{copy.checkout}</Link>
      </aside>
    </div>
  );
}
