"use client";

import { useShop } from "../../_shared/shop-provider";
import { Ink } from "../_paper/ink";
import { tornTop } from "../_paper/torn";
import s from "./footer.module.css";

const EDGES = { "--sheet": tornTop(1.1, 59), "--ink": tornTop(1.1, 83, 0.9) } as React.CSSProperties;

const SAY = {
  pay: { en: "Pay with cash or card", ar: "ادفع كاش أو بالكارت" },
  demo: { en: "A portfolio project. Makers, food, prices and delivery times are examples.", ar: "مشروع تجريبي. أصحاب الأكل والأصناف والأسعار ومواعيد التوصيل أمثلة." },
  photos: { en: "Food photos: Unsplash.", ar: "صور الأكل: Unsplash." },
};

/** The last sheet of wrapping paper, torn along its top and laid over the map. */
export function Footer() {
  const { t, copy } = useShop();
  return (
    <footer className={s.footer} style={EDGES}>
      <div className={s.lift}><div className={s.sheet}><Ink className={s.print} /></div></div>
      <p className={s.name}>{copy.brand}</p>
      <p>{copy.hours}</p>
      <p>{t(SAY.pay)}</p>
      <p className={s.demo}>
        {t(SAY.demo)}<br />
        {t(SAY.photos)}
      </p>
    </footer>
  );
}
