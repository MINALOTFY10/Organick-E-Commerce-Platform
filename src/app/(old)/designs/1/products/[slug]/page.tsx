"use client";

import Link from "next/link";
import { notFound } from "next/navigation";
import { use } from "react";
import { categoryName, findProduct, relatedTo } from "../../../_shared/catalog";
import { Photo, Quantity } from "../../../_shared/controls";
import { useShop } from "../../../_shared/shop-provider";
import { PriceTag, Shelf } from "../../_ui/shelf";
import { BASE } from "../../_ui/shell";
import s from "../../_ui/shelf.module.css";

export default function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { copy, t } = useShop();
  const product = findProduct(use(params).slug);
  if (!product) notFound();

  return (
    <>
      <article className={s.product}>
        <div className={s.stage}>
          <Photo product={product} trim eager sizes="(min-width: 64rem) 34rem, 90vw" />
          <div className={s.rail}><PriceTag product={product} large /></div>
        </div>
        <div className={s.facts}>
          <Link href={`${BASE}/products?cat=${product.category}`}>{t(categoryName(product.category))}</Link>
          <h1>{t(product.name)}</h1>
          <p className={s.size}>{t(product.size)}</p>
          <p>{t(product.about)}</p>
          <Quantity product={product} className={s.quantityLarge} addLabel={copy.addToBasket} />
        </div>
      </article>
      <h2 className={s.relatedTitle}>{copy.goesWith}</h2>
      <Shelf products={relatedTo(product, 8)} kind="row" />
    </>
  );
}
