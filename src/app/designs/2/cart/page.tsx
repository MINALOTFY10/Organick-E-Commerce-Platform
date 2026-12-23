"use client";

import Link from "next/link";
import { Photo, Quantity } from "../../_shared/controls";
import { useShop } from "../../_shared/shop-provider";
import { BASE, DAY } from "../_ui/moments";
import { Sums } from "../_ui/sums";
import s from "../_ui/day.module.css";

export default function Cart() {
  const { copy, basket, t, price, lang } = useShop();

  if (basket.count === 0) {
    return (
      <div className={s.empty}>
        <h1>{copy.yourBasket}</h1>
        <p>{copy.emptyBasket}</p>
        <Link href={BASE} className={s.primary}>{copy.startShopping}</Link>
      </div>
    );
  }

  // Each item is listed once, under the first part of the day it is meant for.
  const groups = DAY.map((part) => ({ part, lines: basket.lines.filter((line) => line.product.moments[0] === part.id) }));

  return (
    <>
      <h1 className={s.pageTitle}>{lang === "ar" ? "يومك لحد دلوقتي" : "Your day so far"}</h1>
      {groups.filter((group) => group.lines.length).map(({ part, lines }) => (
        <section key={part.id} className={s.dayGroup} data-part={part.id}>
          <h2><part.icon size={24} aria-hidden /> {t(part.name)}</h2>
          <ul>
            {lines.map(({ product, total }) => (
              <li key={product.slug}>
                <span className={s.plate}><Photo product={product} eager sizes="6rem" /></span>
                <div>
                  <Link href={`${BASE}/products/${product.slug}`}>{t(product.name)}</Link>
                  <small>{t(product.size)}</small>
                </div>
                <b>{price(total)}</b>
                <Quantity product={product} className={s.quantity} />
              </li>
            ))}
          </ul>
        </section>
      ))}
      <section className={s.dayEnd}>
        <Sums />
        <Link href={`${BASE}/checkout`} className={s.primary} aria-disabled={basket.missing > 0}>{copy.checkout}</Link>
      </section>
    </>
  );
}
