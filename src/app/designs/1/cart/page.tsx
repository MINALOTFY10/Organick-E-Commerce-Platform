"use client";

import Link from "next/link";
import { Photo, Quantity } from "../../_shared/controls";
import { useShop } from "../../_shared/shop-provider";
import { Receipt } from "../_ui/receipt";
import { BASE } from "../_ui/shell";
import s from "../_ui/shelf.module.css";

export default function Cart() {
  const { copy, basket, t, price, setQuantity } = useShop();

  if (basket.count === 0) {
    return (
      <div className={s.empty}>
        <h1>{copy.yourBasket}</h1>
        <p>{copy.emptyBasket}</p>
        <Link href={BASE} className={s.primary}>{copy.startShopping}</Link>
      </div>
    );
  }

  return (
    <>
      <h1 className={s.pageTitle}>{copy.yourBasket}</h1>
      <div className={s.till}>
        <div>
          <div className={s.belt} aria-hidden>
            {basket.lines.map(({ product }) => <Photo key={product.slug} product={product} trim eager sizes="8rem" />)}
          </div>
          <ul className={s.lines}>
            {basket.lines.map(({ product, total }) => (
              <li key={product.slug}>
                <div>
                  <Link href={`${BASE}/products/${product.slug}`}>{t(product.name)}</Link>
                  <small>{t(product.size)}{copy.comma}{price(product.price)}</small>
                </div>
                <Quantity product={product} className={s.quantity} />
                <b>{price(total)}</b>
                <button type="button" onClick={() => setQuantity(product.slug, 0)} aria-label={`${copy.remove}: ${t(product.name)}`}>{copy.remove}</button>
              </li>
            ))}
          </ul>
        </div>
        <Receipt>
          <Link href={`${BASE}/checkout`} className={s.primary} aria-disabled={basket.missing > 0}>{copy.checkout}</Link>
        </Receipt>
      </div>
    </>
  );
}
