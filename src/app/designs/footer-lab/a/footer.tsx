"use client";

import Image from "next/image";
import { useShop } from "../../_shared/shop-provider";
import { unsplash } from "../../home/_photos/photos";
import { Sheet, StarToTop } from "../parts";
import s from "./footer.module.css";
import { RADISHES } from "./radishes";

/** The name in three parts. The bunch stands in the place of the middle one, which is an upright stroke in both languages. The hidden sign (ZWJ) keeps the ج in the form that it has inside a word. */
const NAME = { en: ["Organ", "i", "ck"], ar: ["أورج\u200d", "ا", "نيك"] };

const Bunch = ({ part, className }: { part: "all" | "near"; className: string }) => (
  <span className={className} aria-hidden>
    <svg width="0" height="0"><clipPath id={`radish-${part}`} clipPathUnits="objectBoundingBox"><path clipRule="evenodd" transform={`scale(.0008 ${1 / RADISHES.height})`} d={RADISHES[part]} /></clipPath></svg>
    <Image loader={unsplash(RADISHES)} src={RADISHES.id} alt="" width={1250} height={RADISHES.height} sizes="(min-width: 60rem) 40vw, 60vw" draggable={false} style={{ clipPath: `url(#radish-${part})` }} />
  </span>
);

/** Tied in: a bunch of radishes is one of the letters. The leaves are behind the name, the radishes in front of it. */
export function FooterA() {
  const { lang } = useShop();
  const [start, letter, end] = NAME[lang];
  return (
    <Sheet className={s.footer}>
      <p className={s.name}>{start}<span className={s.letter}>{letter}<Bunch part="all" className={s.all} /><Bunch part="near" className={s.near} /></span>{end}</p>
      <StarToTop say={{ en: "Back to breakfast", ar: "ارجع للفطار" }} className={s.star} />
    </Sheet>
  );
}
