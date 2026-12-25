"use client";

import Link from "next/link";
import type { Product } from "../../_shared/catalog";
import { Photo, Quantity } from "../../_shared/controls";
import { useShop } from "../../_shared/shop-provider";
import { BASE } from "./shell";
import s from "./aubergine.module.css";

export function Item({ product, eager = false }: { product: Product; eager?: boolean }) {
  const { t, price } = useShop();
  return (
    <li className={s.item}>
      <Link href={`${BASE}/products/${product.slug}`} className={s.itemPicture}>
        <Photo product={product} trim eager={eager} sizes="(min-width: 64rem) 34rem, 90vw" />
      </Link>
      <div className={s.itemText}>
        <Link href={`${BASE}/products/${product.slug}`}>{t(product.name)}</Link>
        <span>{price(product.price)} {product.was && <s>{price(product.was)}</s>}</span>
      </div>
      <Quantity product={product} className={s.quantity} />
    </li>
  );
}
