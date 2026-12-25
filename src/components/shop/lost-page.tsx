"use client";

import { LoafEdge, LoafPhoto } from "@/app/[locale]/_home/bread/loaf-photo";
import { ROUND_LOAF } from "@/app/[locale]/_home/bread/loaves";
import { Link } from "@/i18n/navigation";
import { useLang } from "@/lib/shop/use-lang";
import { bitten } from "./lost-bite";
import s from "./lost-page.module.css";
import { HOME, LostSheet, smallClass, starClass } from "./lost-sheet";

const SAY = {
  title: { en: "Someone ate\u00a0this page", ar: "حد\u00a0أكل الصفحة\u00a0دي" },
  crumbs: { en: "Only crumbs are left here. There is plenty more in the shop.", ar: "ما فضلش هنا غير الفتافيت. بس لسه فيه كتير في المحل." },
  address: { en: "404: this address does not exist.", ar: "٤٠٤: العنوان ده مش موجود." },
};

/** In percents of the photo of the loaf, which is 2 wide by 3 high. */
const BITE = bitten({ x: 17, y: 36, width: 45, height: 30 }, 11, [
  { x: 23, y: 40, width: 7, height: 4.4 }, { x: 30.5, y: 34, width: 4.4, height: 2.8 }, { x: 18, y: 45.5, width: 3.4, height: 2.2 },
]);

/** For an address that no page has: a loaf that someone took a bite out of. */
export function LostPage() {
  const { t } = useLang();
  return (
    <LostSheet
      className={s.lost}
      ink="deep"
      title={t(SAY.title)}
      food={
        <div className={s.loaf}>
          <LoafEdge loaf={ROUND_LOAF} />
          <div style={{ clipPath: `polygon(evenodd, ${BITE.sheet})` }}><div className={s.white} style={{ clipPath: `url(#loaf-${ROUND_LOAF.id})` }} /></div>
          <div style={{ clipPath: `polygon(evenodd, ${BITE.print})` }}><LoafPhoto loaf={ROUND_LOAF} className={s.photo} sizes="(min-width: 60rem) 48vw, 100vw" food /></div>
        </div>
      }
      star={<Link href="/" className={starClass}><span>{t(HOME)}</span></Link>}
    >
      <p>{t(SAY.crumbs)}</p>
      <p className={smallClass}>{t(SAY.address)}</p>
    </LostSheet>
  );
}
