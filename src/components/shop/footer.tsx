"use client";

import { useTranslations } from "next-intl";
import Image from "next/image";
import { useLang } from "@/lib/shop/use-lang";
import { FoodEdge } from "@/components/paper/food-edge";
import { ORANGE } from "@/components/map/orange";
import { Ink } from "@/components/paper/ink";
import { SEAM, tornTop } from "@/components/paper/torn";
import { unsplash } from "@/lib/shop/photos";
import s from "./footer.module.css";

const EDGES = { "--sheet": tornTop(SEAM.lean, 59), "--ink": tornTop(SEAM.lean, 83, SEAM.rim) } as React.CSSProperties;

const SAY = {
  pay: { en: "Pay with cash or card", ar: "ادفع كاش أو بالكارت" },
  demo: { en: "A portfolio project. Makers, food, prices and delivery times are examples.", ar: "مشروع تجريبي. أصحاب الأكل والأصناف والأسعار ومواعيد التوصيل أمثلة." },
  photos: { en: "Food photos: Unsplash.", ar: "صور الأكل: Unsplash." },
};

/** The last sheet of wrapping paper, torn along its top and laid over the map. The orange of the map ends here, as the dot of the i (in Arabic, of the ن). */
export function Footer() {
  const { t } = useLang();
  const copy = useTranslations("shop");
  return (
    <footer className={s.footer} style={EDGES}>
      <div className={s.lift}><div className={s.sheet}><Ink className={s.print} /></div></div>
      <p className={s.name}>
        <span>
          {copy("brand")}
          <FoodEdge id="footer-orange" height={ORANGE.size} path={ORANGE.edge} />
          <Image className={s.orange} loader={unsplash(ORANGE)} src={ORANGE.id} alt="" width={ORANGE.size} height={ORANGE.size} sizes="8vw" draggable={false} />
        </span>
      </p>
      <p>{copy("hours")}</p>
      <p>{t(SAY.pay)}</p>
      <p className={s.demo}>{t(SAY.demo)} {t(SAY.photos)}</p>
    </footer>
  );
}
