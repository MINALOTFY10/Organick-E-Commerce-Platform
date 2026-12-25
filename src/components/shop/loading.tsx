"use client";

import Image from "next/image";
import { ORANGE } from "@/components/map/orange";
import { FoodEdge } from "@/components/paper/food-edge";
import { Ink } from "@/components/paper/ink";
import { useLang } from "@/lib/shop/use-lang";
import { unsplash } from "@/lib/shop/photos";
import s from "./loading.module.css";

const SAY = { wait: { en: "On its way", ar: "جاي في السكة" } };

/**
 * While a page or a part of it is on its way: the orange of the map rolls along the road.
 * It fills the first screen. For a smaller place set `--room` around it, for example to 20rem.
 */
export function Loading() {
  const { t } = useLang();
  return (
    <div className={s.loading} role="status">
      <Ink className={s.paper} />
      <p>{t(SAY.wait)}</p>
      <div className={s.road} aria-hidden>
        <FoodEdge id="loading-orange" height={ORANGE.size} path={ORANGE.edge} />
        <div className={s.orange}>
          <Image loader={unsplash(ORANGE)} src={ORANGE.id} alt="" width={ORANGE.size} height={ORANGE.size} sizes="(min-width: 60rem) 12vw, 22vw" loading="eager" draggable={false} />
        </div>
      </div>
    </div>
  );
}
