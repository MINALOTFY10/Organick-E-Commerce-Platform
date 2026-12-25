"use client";

import Link from "next/link";
import type { Product } from "../../_shared/catalog";
import { Photo, Quantity } from "../../_shared/controls";
import { useShop } from "../../_shared/shop-provider";
import { BASE } from "./moments";
import s from "./day.module.css";

/** A product served on a white plate. */
export function Plate({ product, eager = false }: { product: Product; eager?: boolean }) {
  const { t, price } = useShop();
  return (
    <li className={s.plateItem}>
      <Link href={`${BASE}/products/${product.slug}`}>
        <span className={s.plate}><Photo product={product} eager={eager} sizes="(min-width: 64rem) 15rem, 45vw" /></span>
        <span className={s.plateName}>{t(product.name)}</span>
      </Link>
      <span className={s.plateSize}>{t(product.size)}</span>
      <span className={s.platePrice}>
        {price(product.price)}
        {product.was && <s>{price(product.was)}</s>}
      </span>
      <Quantity product={product} className={s.quantity} />
    </li>
  );
}
