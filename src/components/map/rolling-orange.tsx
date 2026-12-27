"use client";

import Image from "next/image";
import { clockTime } from "@/lib/shop/hours";
import { useLang } from "@/lib/shop/use-lang";
import { FoodEdge } from "@/components/paper/food-edge";
import { unsplash } from "@/lib/shop/photos";
import { RADIUS } from "./camera";
import { ORANGE } from "./orange";
import s from "./rolling-orange.module.css";
import type { Roll } from "./use-roll";

/** Half an orange on the map. It is a wheel, and the star on its heart tells the minutes when it has arrived. While the shop is closed, it tells the hour when it opens. */
export function RollingOrange({ roll: { area, camera, orange, turn, size, arrived }, opens }: { roll: Roll; opens?: string }) {
  const { number, lang } = useLang();
  // `translate` counts in the size of the thing itself, so one step is the width of the orange
  const across = ((orange.x - camera.x) * camera.zoom) / (2 * RADIUS), down = ((orange.y - camera.y) * camera.zoom) / (2 * RADIUS);
  return (
    <div className={s.orange} style={{ transform: `translate(${across * 100}%, ${down * 100}%) scale(${size})` }} aria-hidden>
      <FoodEdge id="orange-wheel" height={ORANGE.size} path={ORANGE.edge} />
      <div className={s.wheel} style={{ transform: `rotate(${turn}deg)` }}>
        <Image loader={unsplash(ORANGE)} src={ORANGE.id} alt="" width={ORANGE.size} height={ORANGE.size} sizes="(min-width: 60rem) 15vw, 32vw" draggable={false} style={{ clipPath: "url(#orange-wheel)" }} />
      </div>
      <b className={s.star} data-arrived={arrived || undefined}>{opens ? clockTime(opens, lang) : number(area.minutes)}</b>
    </div>
  );
}
