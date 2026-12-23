"use client";

import { useShop } from "../../_shared/shop-provider";
import { PosterScene } from "./poster-scene";
import type { Poster } from "./posters";
import { Take } from "./take";
import s from "./banner.module.css";

/** One product, one big headline, one star to take it. The photo shows through a hole ripped in the paper. */
export function Banner({ poster }: { poster: Poster }) {
  const { t } = useShop();
  return (
    <section className={s.banner}>
      <PosterScene poster={poster} />
      <Take poster={poster} words={s.words} star={s.star}><h2>{t(poster.title)}</h2></Take>
    </section>
  );
}
