"use client";

import Link from "next/link";
import type { Product } from "../../_shared/catalog";
import { Photo, Quantity } from "../../_shared/controls";
import { useShop } from "../../_shared/shop-provider";
import { BASE } from "./shell";
import s from "./shelf.module.css";

export function PriceTag({ product, large = false }: { product: Product; large?: boolean }) {
  const { price } = useShop();
  return (
    <span className={s.tag} data-offer={product.was ? "" : undefined} data-large={large ? "" : undefined}>
      <b>{price(product.price)}</b>
      {product.was && <s>{price(product.was)}</s>}
    </span>
  );
}

function ShelfItem({ product, eager }: { product: Product; eager: boolean }) {
  const { t } = useShop();
  return (
    <li className={s.item}>
      <Link href={`${BASE}/products/${product.slug}`} className={s.standing}>
        <Photo product={product} trim eager={eager} sizes="(min-width: 64rem) 13rem, 10rem" />
        <span className={s.itemName}>{t(product.name)}</span>
      </Link>
      <div className={s.rail}><PriceTag product={product} /></div>
      <div className={s.under}>
        <span>{t(product.size)}</span>
        <Quantity product={product} className={s.quantity} />
      </div>
    </li>
  );
}

/** One shelf. "row" scrolls sideways, "wall" stacks shelf under shelf. */
export function Shelf({ products, kind, eager = false }: { products: Product[]; kind: "row" | "wall"; eager?: boolean }) {
  return (
    <ul className={kind === "row" ? s.shelfRow : s.shelfWall}>
      {products.map((product) => <ShelfItem key={product.slug} product={product} eager={eager} />)}
      {kind === "row" && <li aria-hidden className={s.emptyShelf} />}
    </ul>
  );
}
