"use client";

import Image from "next/image";
import { FoodEdge } from "@/components/paper/food-edge";
import { Title } from "../banner/poster-parts";
import type { PhotoPoster } from "../banner/posters";
import { Take } from "../banner/take";
import { Ink } from "@/components/paper/ink";
import { SEAM, tornAcross } from "@/components/paper/torn";
import { useOrder } from "@/components/shop/use-order";
import { type FreePhoto, unsplash } from "@/lib/shop/photos";
import s from "./sunrise.module.css";

/** The row of oranges the sun comes up behind. */
const ROW: FreePhoto = { id: "1611080626919-7cf5a9dbab5b", cut: { x: 0, y: 2150, width: 3024, height: 900 } };

/** The blue paper is torn along its foot. `rim` ends the ink a little earlier, so the white paper shows. */
const foot = (seed: number, rim = 0) => `0% 0%, ${tornAcross(SEAM.lean - rim, -SEAM.lean - rim, seed)}, 100% 0%`;
const SKY = { "--sheet": foot(41), "--ink": foot(67, SEAM.rim) } as React.CSSProperties;

/** After this many the sun is high enough. It must not cover the title. */
const HIGHEST = 4;

/** The half orange comes up behind its own pile, like the sun. Every kilo you take lifts it a little. */
export function Sunrise({ poster }: { poster: PhotoPoster }) {
  const { quantityOf } = useOrder();
  const { slug, photo, cut, height, food } = poster;
  return (
    <section className={s.sunrise} style={{ ...SKY, "--rise": Math.min(quantityOf(slug), HIGHEST) } as React.CSSProperties}>
      <div className={s.scene} aria-hidden>
        <FoodEdge id="sun-orange" height={height} path={food} />
        <div className={s.pile}><Image loader={unsplash(ROW)} src={ROW.id} alt="" fill sizes="(min-width: 60rem) 100vw, 170vw" draggable={false} /></div>
        <div className={s.lift}><div className={s.sheet}><Ink className={s.sky} /></div></div>
      </div>
      <Title poster={poster} className={s.title} />
      <div className={s.scene} aria-hidden>
        <div className={s.sun}><Image loader={unsplash({ cut })} src={photo} alt="" width={1250} height={height} sizes="(min-width: 60rem) 46vw, 76vw" draggable={false} style={{ clipPath: "url(#sun-orange)" }} /></div>
      </div>
      <Take poster={poster} words={s.words} star={s.star} />
    </section>
  );
}
