"use client";

import Image from "next/image";
import { FoodEdge, Title } from "../_banner/poster-parts";
import type { PhotoPoster } from "../_banner/posters";
import { Take } from "../_banner/take";
import { Ink } from "../_paper/ink";
import { tornDisc } from "../_paper/torn";
import { useOrder } from "../_parts/order-provider";
import { unsplash } from "../_photos/photos";
import s from "./big-one.module.css";

/** One whole cut orange on a round sheet of torn paper. Every kilo you take rolls it on a little. */
export function BigOne({ poster }: { poster: PhotoPoster }) {
  const { quantityOf } = useOrder();
  const { slug, photo, cut, height, food } = poster;
  return (
    <section className={s.one} style={{ "--roll": quantityOf(slug) } as React.CSSProperties}>
      <Ink className={s.night} />
      <div className={s.scene} aria-hidden>
        <FoodEdge id="big-orange" height={height} path={food} />
        <div className={s.disc}>
          <div className={s.white} style={{ clipPath: `polygon(${tornDisc(7)})` }} />
          <div style={{ clipPath: `polygon(${tornDisc(31, 0.9)})` }}><Ink className={s.paper} /></div>
        </div>
      </div>
      <Title poster={poster} className={s.title} />
      <div className={s.scene} aria-hidden>
        <div className={s.fruit}><div className={s.turn}><Image loader={unsplash({ cut })} src={photo} alt="" width={1250} height={height} sizes="(min-width: 60rem) 47vw, 92vw" draggable={false} style={{ clipPath: "url(#big-orange)" }} /></div></div>
      </div>
      <Take poster={poster} words={s.words} star={s.star} />
    </section>
  );
}
