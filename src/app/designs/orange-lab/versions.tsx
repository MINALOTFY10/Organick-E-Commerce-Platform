"use client";

import Image from "next/image";
import { useRef } from "react";
import { findProduct } from "../_shared/catalog";
import { useShop } from "../_shared/shop-provider";
import { MAKERS } from "../boards/_shared/makers";
import { ORANGES } from "../home/_banner/posters";
import { Ink } from "../home/_paper/ink";
import { tornAcross } from "../home/_paper/torn";
import { useOrder } from "../home/_parts/order-provider";
import { unsplash } from "../home/_photos/photos";
import s from "./lab.module.css";

const { slug, photo, height, food, title, line, take, another, maker } = ORANGES;

/** The words and the star. The same in every version. */
function useTake() {
  const { t, copy, price, number, lang } = useShop();
  const { quantityOf, setQuantity } = useOrder();
  const star = useRef<HTMLButtonElement>(null);
  const product = findProduct(slug)!, quantity = quantityOf(slug), { name, place } = MAKERS[maker];
  const takeOneOut = () => {
    if (quantity === 1) star.current?.focus();
    setQuantity(slug, quantity - 1);
  };
  return {
    quantity,
    words: (
      <div className={s.words}>
        <p>{t(line)}</p>
        <div className={s.note}>
          <p role="status">{quantity > 0 && (lang === "ar" ? `في طلبك: ${number(quantity)}` : `${quantity} in your order`)}</p>
          {quantity > 0 ? <button type="button" onClick={takeOneOut}>{t({ en: "Take one out", ar: "شيل واحد" })}</button> : <small>{t(name)}{copy.comma}{t(place)}</small>}
        </div>
      </div>
    ),
    star: (
      <button ref={star} type="button" className={s.star} data-taken={quantity > 0 || undefined} onClick={() => setQuantity(slug, quantity + 1)}>
        <b>{t(quantity > 0 ? another : take)}</b> <span>{price(product.price)}</span>
      </button>
    ),
  };
}

const Outline = () => (
  <svg width="0" height="0" className={s.outline} aria-hidden>
    <clipPath id="half-orange" clipPathUnits="objectBoundingBox"><path transform={`scale(.0008 ${1 / height})`} d={food} /></clipPath>
  </svg>
);

const Photo = ({ cut, sizes }: { cut?: boolean; sizes: string }) => (
  <Image loader={unsplash({})} src={photo} alt="" width={1250} height={height} sizes={sizes} draggable={false} style={cut ? { clipPath: "url(#half-orange)" } : undefined} />
);

const SKY = { "--sheet": `0% 0%, ${tornAcross(1.2, -0.6, 41)}, 100% 0%`, "--ink": `0% 0%, ${tornAcross(0.3, -1.5, 67)}, 100% 0%` } as React.CSSProperties;

/** B. The half orange comes up behind its own pile, like the sun. Every kilo lifts it a little. */
export function Sunrise() {
  const { t } = useShop();
  const { quantity, words, star } = useTake();
  const sizes = "(min-width: 60rem) 142vw, 224vw";
  return (
    <section className={s.sunrise} style={{ "--lift": Math.min(quantity, 4) } as React.CSSProperties}>
      <Outline />
      <div className={s.scene} style={SKY} aria-hidden>
        <div className={`${s.pile} ${s.row}`}><Photo sizes="(min-width: 60rem) 100vw, 160vw" /></div>
        <div className={s.sheetShadow}><div className={s.sheet}><Ink className={s.sky} /></div></div>
      </div>
      <h2>{t(title)}</h2>
      <div className={s.scene} aria-hidden><div className={`${s.pile} ${s.sun}`}><Photo cut sizes={sizes} /></div></div>
      {words}
      {star}
    </section>
  );
}

/** C. The half orange is a letter: the O in English, the dots of تق in Arabic. Every kilo rolls it. */
export function Letter() {
  const { lang } = useShop();
  const { quantity, words, star } = useTake();
  const [big, small] = lang === "ar" ? ["البرتقال", "موسم"] : ["Orange", "season"];
  const word = (
    <span className={s.big} key="big"><span className={s.word}>{big}
      <span className={s.half} aria-hidden><span style={{ rotate: `${quantity * 45}deg` }}><Photo cut sizes="(min-width: 60rem) 65vw, 75vw" /></span></span>
    </span></span>
  );
  const other = <span className={s.small} key="small">{small}</span>;
  return (
    <section className={s.letter}>
      <Outline />
      <Ink className={s.print} />
      <h2>{lang === "ar" ? [other, " ", word] : [word, " ", other]}</h2>
      {words}
      {star}
    </section>
  );
}
