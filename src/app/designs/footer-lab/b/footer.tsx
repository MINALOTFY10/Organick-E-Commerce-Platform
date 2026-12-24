"use client";

import Image from "next/image";
import { useShop } from "../../_shared/shop-provider";
import { Ink } from "../../home/_paper/ink";
import { scrap, tornSheet } from "../../home/_paper/torn";
import { useOrder } from "../../home/_parts/order-provider";
import { unsplash } from "../../home/_photos/photos";
import { Sheet, StarToTop } from "../parts";
import { BAG } from "./bag";
import s from "./footer.module.css";

const SAY = { title: { en: "Enjoy your\nbreakfast", ar: "بالهنا\nوالشفا" }, top: { en: "Wrap yours", ar: "لفّ فطارك" } };
const LABEL = { "--label": tornSheet(17), "--label-ink": tornSheet(29, 3) } as React.CSSProperties;

const TAG = { "--label": scrap(41), "--label-ink": scrap(43) } as React.CSSProperties;

/** At your door: a hand holds out the bag. Its label shows your area and what is in your order. */
export function FooterB() {
  const { t, copy, lang, number, price } = useShop();
  const { area, totals: { count, subtotal } } = useOrder();
  const ar = lang === "ar";
  const order = count === 0 ? (ar ? "لسه فاضية" : "Still empty") : ar ? `${number(count)} في الشنطة، ${price(subtotal)}` : `${count} in the bag, ${price(subtotal)}`;
  return (
    <Sheet className={s.footer} brand>
      <h2 className={s.title}>{t(SAY.title)}</h2>
      <div className={s.hand}>
        <div className={s.photo} aria-hidden>
          <svg width="0" height="0"><clipPath id="door-bag" clipPathUnits="objectBoundingBox"><path transform={`scale(${1 / BAG.width} ${1 / BAG.height})`} d={BAG.all} /></clipPath></svg>
          <Image loader={unsplash(BAG)} src={BAG.id} alt="" width={BAG.width} height={BAG.height} sizes="(min-width: 60rem) 45vw, 100vw" draggable={false} style={{ clipPath: "url(#door-bag)" }} />
        </div>
        <div className={s.tag} style={TAG} aria-hidden><Ink className={s.paper} sizes="20vw" />{copy.brand}</div>
        <div className={s.label} style={LABEL}>
          <Ink className={s.paper} sizes="30vw" />
          <b>{t(area.name)}</b>
          <p>{ar ? `في ${number(area.minutes)} دقيقة` : `in ${area.minutes} minutes`}</p>
          <p role="status">{order}</p>
        </div>
      </div>
      <StarToTop say={SAY.top} className={s.star} />
    </Sheet>
  );
}
