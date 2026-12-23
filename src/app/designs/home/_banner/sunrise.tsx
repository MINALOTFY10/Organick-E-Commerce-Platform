"use client";

import Image from "next/image";
import { useShop } from "../../_shared/shop-provider";
import { Ink } from "../_paper/ink";
import { tornAcross } from "../_paper/torn";
import { useOrder } from "../_parts/order-provider";
import { unsplash } from "../_photos/photos";
import { PILE, type Poster } from "./posters";
import { Take } from "./take";
import s from "./sunrise.module.css";

/** The blue paper is torn along its foot. The ink ends a little earlier, so a white rim shows. */
const SKY = { "--sheet": `0% 0%, ${tornAcross(1.2, -0.6, 41)}, 100% 0%`, "--ink": `0% 0%, ${tornAcross(0.3, -1.5, 67)}, 100% 0%` } as React.CSSProperties;

/** After this many the sun is high enough. It must not cover the title. */
const HIGHEST = 4;

/** The half orange comes up behind its own pile, like the sun. Every kilo you take lifts it a little. */
export function Sunrise({ poster }: { poster: Poster }) {
  const { t } = useShop();
  const { quantityOf } = useOrder();
  const { slug, photo, cut, height, food, title } = poster;
  return (
    <section className={s.sunrise} style={{ ...SKY, "--lift": Math.min(quantityOf(slug), HIGHEST) } as React.CSSProperties}>
      <div className={s.scene} aria-hidden>
        <svg width="0" height="0" className={s.outline}>
          <clipPath id={`food-${slug}`} clipPathUnits="objectBoundingBox"><path transform={`scale(.0008 ${1 / height})`} d={food} /></clipPath>
        </svg>
        <div className={s.pile}><Image loader={unsplash(PILE)} src={PILE.id} alt="" fill sizes="(min-width: 60rem) 100vw, 170vw" draggable={false} /></div>
        <div className={s.lift}><div className={s.sheet}><Ink className={s.sky} /></div></div>
      </div>
      <h2 className={s.title}>{t(title)}</h2>
      <div className={s.scene} aria-hidden>
        <div className={s.sun}><Image loader={unsplash({ cut })} src={photo} alt="" width={1250} height={height} sizes="(min-width: 60rem) 60vw, 95vw" draggable={false} style={{ clipPath: `url(#food-${slug})` }} /></div>
      </div>
      <Take poster={poster} words={s.words} star={s.star} />
    </section>
  );
}
