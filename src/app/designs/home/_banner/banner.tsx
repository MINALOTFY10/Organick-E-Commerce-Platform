"use client";

import { useRef } from "react";
import { findProduct } from "../../_shared/catalog";
import { useShop } from "../../_shared/shop-provider";
import { MAKERS } from "../../boards/_shared/makers";
import { useOrder } from "../_parts/order-provider";
import { PosterScene } from "./poster-scene";
import type { Poster } from "./posters";
import s from "./banner.module.css";

const SAY = { undo: { en: "Take one out", ar: "شيل واحد" } };

/** One product, one big headline, one star to take it. */
export function Banner({ poster }: { poster: Poster }) {
  const { t, copy, price, number, lang } = useShop();
  const { quantityOf, setQuantity } = useOrder();
  const star = useRef<HTMLButtonElement>(null);
  const product = findProduct(poster.slug);
  if (!product) return null;
  const { name, place } = MAKERS[poster.maker];
  const quantity = quantityOf(product.slug);

  const takeOneOut = () => {
    // This button goes away with the last one, so the keyboard moves to the star.
    if (quantity === 1) star.current?.focus();
    setQuantity(product.slug, quantity - 1);
  };

  return (
    <section className={s.banner} data-paper={poster.paper}>
      <PosterScene poster={poster} />
      <div className={s.words}>
        <h2>{t(poster.title)}</h2>
        <p>{t(poster.line)}</p>
        <div className={s.note}>
          <p role="status">{quantity > 0 && (lang === "ar" ? `في طلبك: ${number(quantity)}` : `${quantity} in your order`)}</p>
          {quantity > 0 ? <button type="button" onClick={takeOneOut}>{t(SAY.undo)}</button> : <small>{t(name)}{copy.comma}{t(place)}</small>}
        </div>
      </div>
      <button ref={star} type="button" className={s.star} data-taken={quantity > 0 || undefined} onClick={() => setQuantity(product.slug, quantity + 1)}>
        <b>{t(quantity > 0 ? poster.another : poster.take)}</b> <span>{price(product.price)}</span>
      </button>
    </section>
  );
}
