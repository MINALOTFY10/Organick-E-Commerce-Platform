"use client";

import { Title } from "../banner/poster-parts";
import type { Poster } from "../banner/posters";
import { Take } from "../banner/take";
import { ripped, tornBand } from "@/components/paper/holes";
import { Ink } from "@/components/paper/ink";
import { useOrder } from "@/components/shop/use-order";
import { LoafEdge, LoafPhoto } from "./loaf-photo";
import { HELD_LOAF } from "./loaves";
import s from "./hands.module.css";

/** The hole for each screen, in percents of the section on a computer. On a phone the paper is torn from side to side. */
const WIDE = ripped({ x: 49.7, y: 55.6, width: 58, height: 37.9 }, 41), SMALL = tornBand(28.5, 64, 12);

const EDGES = { "--sheet": WIDE.sheet, "--ink": WIDE.ink, "--sheet-small": SMALL.sheet, "--ink-small": SMALL.ink } as React.CSSProperties;

const SIZES = "(min-width: 60rem) 76vw, 136vw";

/** After this many the loaf is close enough. It must not cover the title. */
const CLOSEST = 4;

/** The baker stands behind the paper and hands you the loaf through a hole. Every loaf you take brings the hands a little closer. */
export function Hands({ poster }: { poster: Poster }) {
  const { quantityOf } = useOrder();
  return (
    <section className={s.hands} style={{ ...EDGES, "--near": Math.min(quantityOf(poster.slug), CLOSEST) } as React.CSSProperties}>
      <div className={s.scene} aria-hidden>
        <LoafEdge loaf={HELD_LOAF} />
        <LoafPhoto loaf={HELD_LOAF} className={s.photo} sizes={SIZES} />
        <div className={s.lift}><div className={s.sheet}><Ink className={s.print} /></div></div>
      </div>
      <Title poster={poster} className={s.title} />
      <div className={s.scene} aria-hidden>
        <div className={s.cover}><LoafPhoto loaf={HELD_LOAF} className={`${s.photo} ${s.shadow}`} sizes={SIZES} food /></div>
        <LoafPhoto loaf={HELD_LOAF} className={s.photo} sizes={SIZES} food />
      </div>
      <Take poster={poster} words={s.words} star={s.star} />
    </section>
  );
}
