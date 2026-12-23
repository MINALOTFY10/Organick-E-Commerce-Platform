"use client";

import Link from "next/link";
import type { Product } from "../../_shared/catalog";
import { Photo, Quantity } from "../../_shared/controls";
import { useShop } from "../../_shared/shop-provider";
import { BASE, TONES } from "./tones";
import s from "./poster.module.css";

/** One product as a small poster. Tiles touch each other, like posters on a wall. */
export function Tile({ product }: { product: Product }) {
  const { t, price } = useShop();
  return (
    <li className={s.tile} data-tone={TONES[product.category]}>
      <Link href={`${BASE}/products/${product.slug}`}>
        <span className={s.sticker}><Photo product={product} eager sizes="(min-width: 64rem) 18rem, 45vw" /></span>
        <span className={s.tileName}>{t(product.name)}</span>
      </Link>
      <span className={s.tilePrice}>
        <b>{price(product.price)}</b> {product.was && <s>{price(product.was)}</s>}
        <small>{t(product.size)}</small>
      </span>
      <Quantity product={product} className={s.quantity} />
    </li>
  );
}
