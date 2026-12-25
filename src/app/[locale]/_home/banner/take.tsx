"use client";

import { useTranslations } from "next-intl";
import { useRef } from "react";
import { findProduct } from "@/lib/shop/catalog";
import { useLang } from "@/lib/shop/use-lang";
import { MAKERS } from "@/lib/shop/makers";
import { useOrder } from "@/components/shop/use-order";
import type { Poster } from "./posters";
import s from "./take.module.css";

const SAY = { undo: { en: "Take one out", ar: "شيل واحد" } };

/** The words of a product banner, and the star that takes one. Each banner gives them their place. */
export function Take({ poster, words, star, children }: { poster: Poster; words: string; star: string; children?: React.ReactNode }) {
  const { t, price, number, lang } = useLang();
  const copy = useTranslations("shop");
  const { quantityOf, setQuantity } = useOrder();
  const button = useRef<HTMLButtonElement>(null);
  const product = findProduct(poster.slug);
  if (!product) return null;
  const { name, place } = MAKERS[poster.maker];
  const quantity = quantityOf(product.slug);

  const takeOneOut = () => {
    // This button goes away with the last one, so the keyboard moves to the star.
    if (quantity === 1) button.current?.focus();
    setQuantity(product.slug, quantity - 1);
  };

  return (
    <>
      <div className={`${s.words} ${words}`}>
        {children}
        <p>{t(poster.line)}</p>
        <div className={s.note}>
          <p role="status">{quantity > 0 && (lang === "ar" ? `في طلبك: ${number(quantity)}` : `${quantity} in your order`)}</p>
          {quantity > 0 ? <button type="button" onClick={takeOneOut}>{t(SAY.undo)}</button> : <small>{t(name)}{copy("comma")}{t(place)}</small>}
        </div>
      </div>
      <button ref={button} type="button" className={`${s.star} ${star}`} data-taken={quantity > 0 || undefined} onClick={() => setQuantity(product.slug, quantity + 1)}>
        <b>{t(quantity > 0 ? poster.another : poster.take)}</b> <span>{price(product.price)}</span>
      </button>
    </>
  );
}
