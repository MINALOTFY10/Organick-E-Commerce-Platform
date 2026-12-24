"use client";

import Image from "next/image";
import { useShop } from "../../_shared/shop-provider";
import { FoodEdge } from "../_banner/poster-parts";
import { unsplash } from "../_photos/photos";
import { RADIUS } from "./camera";
import { ORANGE } from "./orange";
import s from "./rolling-orange.module.css";
import type { Roll } from "./use-roll";

/** Half an orange on the map. It is a wheel, and the star on its heart tells the minutes when it has arrived. */
export function RollingOrange({ roll: { area, camera, orange, turn, size, arrived } }: { roll: Roll }) {
  const { number } = useShop();
  // `translate` counts in the size of the thing itself, so one step is the width of the orange
  const across = ((orange.x - camera.x) * camera.zoom) / (2 * RADIUS), down = ((orange.y - camera.y) * camera.zoom) / (2 * RADIUS);
  return (
    <div className={s.orange} style={{ transform: `translate(${across * 100}%, ${down * 100}%) scale(${size})` }} aria-hidden>
      <FoodEdge id="orange-wheel" height={ORANGE.size} path={ORANGE.edge} />
      <div className={s.wheel} style={{ transform: `rotate(${turn}deg)` }}>
        <Image loader={unsplash(ORANGE)} src={ORANGE.id} alt="" width={ORANGE.size} height={ORANGE.size} sizes="(min-width: 60rem) 15vw, 32vw" draggable={false} style={{ clipPath: "url(#orange-wheel)" }} />
      </div>
      <b className={s.star} data-arrived={arrived || undefined}>{number(area.minutes)}</b>
    </div>
  );
}
