"use client";

import Image from "next/image";
import { useShop } from "../../_shared/shop-provider";
import { FoodEdge } from "../../home/_banner/poster-parts";
import { ORANGE } from "../../home/_map/orange";
import { unsplash } from "../../home/_photos/photos";
import { Sheet, StarToTop } from "../parts";
import s from "./footer.module.css";

const SAY = { title: { en: "Wake up\nto breakfast", ar: "تصبح\nعلى فطار" }, top: { en: "See you at eight", ar: "نشوفك الساعة ٨" } };

/** Good night: the orange of the map rolls on, and becomes the moon. */
export function FooterC() {
  const { t } = useShop();
  return (
    <Sheet className={s.footer} brand>

      <h2 className={s.title}>{t(SAY.title)}</h2>
      <div className={s.night}>
        <div aria-hidden><i /><i /><i /><i /><i /></div>
        <div className={s.moon}>
        <FoodEdge id="moon" height={ORANGE.size} path={ORANGE.edge} />
        <div className={s.wheel} aria-hidden>
          <Image loader={unsplash(ORANGE)} src={ORANGE.id} alt="" width={ORANGE.size} height={ORANGE.size} sizes="(min-width: 60rem) 32vw, 72vw" draggable={false} style={{ clipPath: "url(#moon)" }} />
        </div>
        <StarToTop say={SAY.top} className={s.star} />
      </div>
      </div>
    </Sheet>
  );
}
