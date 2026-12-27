"use client";

import Image from "next/image";
import { useTransition } from "react";
import { ORANGE } from "@/components/map/orange";
import { FoodEdge } from "@/components/paper/food-edge";
import { LostSheet, starClass } from "@/components/shop/lost-sheet";
import { useRouter } from "@/i18n/navigation";
import { unsplash } from "@/lib/shop/photos";
import { useLang } from "@/lib/shop/use-lang";
import { SAY } from "./say";
import s from "./silent.module.css";

/** When the API sleeps. Only the API has the posts, so there is nothing to show in their place. */
export function Silent() {
  const { t } = useLang();
  const { refresh } = useRouter();
  const [asking, ask] = useTransition();
  return (
    <LostSheet
      className={s.silent}
      ink="pink"
      title={t(SAY.silent)}
      food={
        <div className={s.orange}>
          <FoodEdge id="sleeping-orange" height={ORANGE.size} path={ORANGE.edge} />
          <Image loader={unsplash(ORANGE)} src={ORANGE.id} alt="" width={ORANGE.size} height={ORANGE.size} sizes="(min-width: 60rem) 45vw, 92vw" loading="eager" draggable={false} style={{ clipPath: "url(#sleeping-orange)" }} />
        </div>
      }
      star={<button type="button" className={starClass} aria-busy={asking} onClick={() => ask(refresh)}><span>{t(asking ? SAY.asking : SAY.again)}</span></button>}
    >
      <p role="status">{t(SAY.silentText)}</p>
    </LostSheet>
  );
}
