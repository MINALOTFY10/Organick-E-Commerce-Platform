"use client";

import { useLang } from "@/lib/shop/use-lang";
import { Title } from "../banner/poster-parts";
import type { Poster } from "../banner/posters";
import { Take } from "../banner/take";
import { Ink } from "@/components/paper/ink";
import { tornHand } from "@/components/paper/torn";
import { useOrder } from "@/components/shop/use-order";
import { alongEdge, LoafEdge, LoafPhoto } from "./loaf-photo";
import { ROUND_LOAF } from "./loaves";
import s from "./clock.module.css";

/** The hours on the dial. The star stands where the eight should be. */
const HOURS = [1, 2, 3, 4, 5, 6, 7, 9, 10, 11, 12];

/** Where an hour stands on the dial, from its middle: -1 to 1 in both directions. */
const placeOf = (hour: number) => {
  const turn = (hour / 12) * 2 * Math.PI;
  return { "--right": Math.sin(turn).toFixed(4), "--down": (-Math.cos(turn)).toFixed(4) } as React.CSSProperties;
};

/** A clock hand torn from paper. The white one below it is a little larger, so a rim shows. */
const Hand = ({ className, seed }: { className: string; seed: number }) => (
  <div className={`${s.hand} ${className}`}>
    <div className={s.white} style={{ clipPath: `polygon(${tornHand(seed)})` }} />
    <div className={s.white} style={{ clipPath: `polygon(${tornHand(seed, 7)})` }}><Ink className={s.colour} sizes="20vw" /></div>
  </div>
);

/**
 * The loaf is the clock, and it is eight o'clock. The hour hand points at the star. Every loaf you take sends the long hand round once.
 * The paper is pink. `afterPink` makes it blue, so that it does not run together with a pink section above it.
 */
export function Clock({ poster, afterPink }: { poster: Poster; afterPink: boolean }) {
  const { number } = useLang();
  const { quantityOf } = useOrder();
  return (
    <section className={s.clock} data-paper={afterPink ? "blue" : "pink"} style={{ "--rounds": quantityOf(poster.slug), ...placeOf(8) } as React.CSSProperties}>
      <Ink className={s.paper} />
      <div className={s.dial} aria-hidden>
        <LoafEdge loaf={ROUND_LOAF} />
        {HOURS.map((hour) => <b key={hour} style={placeOf(hour)}>{number(hour)}</b>)}
        <LoafPhoto loaf={ROUND_LOAF} className={s.loaf} sizes="(min-width: 60rem) 40vw, 80vw" food><div className={s.warm} style={alongEdge(ROUND_LOAF)} /></LoafPhoto>
        <Hand className={s.long} seed={5} />
        <Hand className={s.short} seed={9} />
        <i className={s.pin} />
      </div>
      <Title poster={poster} className={s.title} />
      <Take poster={poster} words={s.words} star={s.star} />
    </section>
  );
}
