"use client";

import Image from "next/image";
import { useShop } from "../../_shared/shop-provider";
import { MAKERS, type MakerId } from "../../boards/_shared/makers";
import { Ink } from "../_paper/ink";
import { tornStart, tornStrip } from "../_paper/torn";
import { unsplash } from "../_photos/photos";
import type { Story } from "./stories";
import s from "./maker-parts.module.css";

/** The pieces that all three designs share. */

export const TITLE_ID = "makers";

const SAY = {
  title: { en: "Every bite has a name and an address", ar: "كل لقمة ليها اسم وعنوان" },
  inWrap: { en: "In your wrap", ar: "في لفتك" },
};

export function Title({ className }: { className?: string }) {
  const { t } = useShop();
  return <h2 id={TITLE_ID} className={className}>{t(SAY.title)}</h2>;
}

/** The title on its own sheet of paper, torn along the bottom and lying over the makers. */
export const TitleSheet = ({ paper }: { paper: "white" | "pink" }) => (
  <div className={s.title} data-paper={paper}>
    <div className={s.shadow}><div className={s.sheet} style={{ clipPath: `polygon(${tornStrip(0.7, 57)})` }} /></div>
    {paper === "pink" && <div className={s.sheet} style={{ clipPath: `polygon(${tornStrip(0.7, 57, 0.35)})` }}><Ink className={s.ink} /></div>}
    <Title />
  </div>
);

/** A sheet of paper with one torn side. It lies a little over the sheet before it. */
export const TornSheet = ({ seed, children }: { seed: number; children: React.ReactNode }) => (
  <>
    <div className={`${s.shadow} ${s.rim}`}><div className={s.white} style={{ clipPath: `polygon(${tornStart(seed)})` }} /></div>
    <div className={s.inside} style={{ clipPath: `polygon(${tornStart(seed + 40, 5)})` }}>{children}</div>
  </>
);

export function Words({ story, className }: { story: Story; className: string }) {
  const { t, copy } = useShop();
  const { name, place, craft } = MAKERS[story.maker];
  return (
    <div className={`${s.words} ${className}`}>
      <h3>{t(name)}</h3>
      <p>{t(story.line)}</p>
      <p className={s.place}>{t(craft)}{copy.comma}{t(place)}</p>
    </div>
  );
}

export function Sticker({ show, className }: { show: boolean; className: string }) {
  const { t } = useShop();
  return show && <b className={`${s.sticker} ${className}`}>{t(SAY.inWrap)}</b>;
}

/** The best part of the maker's photo, as large as its box. */
export const Closeup = ({ story, sizes }: { story: Story; sizes: string }) => (
  <Image className={s.closeup} loader={unsplash(story.photo)} src={story.photo.id} alt="" fill sizes={sizes} style={{ filter: `brightness(${story.photo.light ?? 1})` }} />
);

/** The class and colour of one maker's paper. */
export const tone = (name: Story["tone"]) => ({ className: s.tone, "data-tone": name });

export interface MakersProps { mine: MakerId[] }
