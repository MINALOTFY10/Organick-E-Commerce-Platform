"use client";

import { notFound } from "next/navigation";
import { use } from "react";
import { findProduct, relatedTo } from "../../../_shared/catalog";
import { Photo, Quantity } from "../../../_shared/controls";
import { useShop } from "../../../_shared/shop-provider";
import { Tile } from "../../_ui/tile";
import { TONES } from "../../_ui/tones";
import s from "../../_ui/poster.module.css";

export default function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { copy, t, price } = useShop();
  const product = findProduct(use(params).slug);
  if (!product) notFound();

  return (
    <>
      <article className={s.poster} data-tone={TONES[product.category]}>
        <div className={s.posterPicture}>
          <span className={s.star}><Photo product={product} trim eager sizes="(min-width: 64rem) 34rem, 85vw" /></span>
          <b className={s.burst}>{price(product.price)}</b>
        </div>
        <div className={s.posterText}>
          <h1>{t(product.name)}</h1>
          <p>{t(product.about)}</p>
          <p className={s.sizeLine}>{t(product.size)} {product.was && <s>{price(product.was)}</s>}</p>
          <Quantity product={product} className={s.quantityLarge} addLabel={copy.addToBasket} />
        </div>
      </article>
      <h2 className={s.strip}>{copy.goesWith}</h2>
      <ul className={s.wall}>{relatedTo(product, 4).map((item) => <Tile key={item.slug} product={item} />)}</ul>
    </>
  );
}
