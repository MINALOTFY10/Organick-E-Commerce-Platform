"use client";

import { Title } from "../banner/poster-parts";
import type { Poster } from "../banner/posters";
import { Take } from "../banner/take";
import { tornArch } from "@/components/paper/holes";
import { Ink } from "@/components/paper/ink";
import { useOrder } from "@/components/shop/use-order";
import { LoafEdge, LoafPhoto } from "./loaf-photo";
import { TWO_LOAVES } from "./loaves";
import s from "./oven.module.css";

const WIDE = tornArch({ x: 34.5, y: 3.4, width: 28.5, height: 37 }, 23), SMALL = tornArch({ x: 55, y: 4, width: 41, height: 60 }, 23);

/** The oven mouth for each screen. */
const EDGES = { "--sheet": WIDE.sheet, "--ink": WIDE.ink, "--sheet-small": SMALL.sheet, "--ink-small": SMALL.ink } as React.CSSProperties;

const SIZES = "(min-width: 60rem) 74vw, 122vw";

/** After this many the board is far enough out of the oven. */
const FURTHEST = 4;

/** The paper is torn open like an oven mouth, and the bread comes out over it. Every loaf you take pulls the board out a little more. */
export function Oven({ poster }: { poster: Poster }) {
  const { quantityOf } = useOrder();
  return (
    <section className={s.oven} style={{ ...EDGES, "--out": Math.min(quantityOf(poster.slug), FURTHEST) } as React.CSSProperties}>
      <div className={s.scene} aria-hidden>
        <LoafEdge loaf={TWO_LOAVES} />
        <LoafPhoto loaf={TWO_LOAVES} className={s.photo} sizes={SIZES} />
        <div className={s.lift}>
          <div className={s.sheet}>
            <Ink className={s.print} />
            <LoafPhoto loaf={TWO_LOAVES} className={`${s.photo} ${s.shadow}`} sizes={SIZES} food />
          </div>
        </div>
        <LoafPhoto loaf={TWO_LOAVES} className={s.photo} sizes={SIZES} food />
      </div>
      <Title poster={poster} className={s.title} />
      <Take poster={poster} words={s.words} star={s.star} />
    </section>
  );
}
