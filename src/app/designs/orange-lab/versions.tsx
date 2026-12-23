"use client";

import Image from "next/image";
import { useShop } from "../_shared/shop-provider";
import type { Poster } from "../home/_banner/posters";
import { Take } from "../home/_banner/take";
import { Ink } from "../home/_paper/ink";
import { useOrder } from "../home/_parts/order-provider";
import { type FreePhoto, unsplash } from "../home/_photos/photos";
import s from "./lab.module.css";

/** The pile of oranges, and its skyline drawn on the photo at 1250 wide. */
const HEAP: FreePhoto = { id: "1611080626919-7cf5a9dbab5b", cut: { x: 0, y: 1860, width: 3024, height: 1512 } };
const SKYLINE = "M1249.8 122.8 1246.5 121.5 1229.8 110.5 1211 103 1193 99.5 1175.2 99.2 1165.2 100.5 1154.5 103 1141.5 107.8 1130 113.8 1114 125.5 1105.5 134 1098.2 143 1095 145.5 1092.8 145.2 1072.2 135.5 1057 130.5 1041 127.2 1023 125.8 1005 126.5 987 129.5 971 134.2 957.5 140 955 140.2 953.5 138.2 954.5 125 954 111.8 952.2 100.5 949.8 91 944.8 78.2 939.5 68.2 933.2 59 924.5 48.8 915.2 40.2 904.5 32.5 892.5 26 883.5 22.2 870 18.2 860.2 16.5 848 15.5 834.2 16 821.8 18 811.5 20.8 801.2 24.5 791.5 29.2 777.5 38.5 763 52 751 68.2 742 87.2 737.2 106 736.2 114.5 736 127.8 735.2 129.5 723.2 139.2 715.8 147 710 155.5 703.5 168.5 701.2 168.2 684.2 149.8 672.8 140.5 661.2 133.2 644.2 125.5 628 120.8 609.2 118 592.5 118 577 120 559.2 124.8 540.2 133.2 528.8 140.5 515.8 151.2 504.2 163.5 494 178.5 485.8 195.8 480.2 214 478.2 216 476.8 214 471.5 196.2 464.8 181.5 458.2 171 449.2 159.8 437.5 148.5 424.5 139.2 411 132.2 395.5 126.8 374.5 123.2 356 123.5 338 126.8 328 130 317.2 134.8 314 135 298.2 123 286.2 116.8 269.5 111.5 253.2 109.5 240 110 226.2 112.5 213.8 116.8 197.2 126 194.5 126.2 179.5 113.8 166 105.2 149 97.8 131.5 93 116.5 91 95.8 91.2 78.8 94 59.5 100.2 42.5 109 27.8 120 18.5 129.5 12.8 136.8 7.2 145.2 2.5 155 0 157.2 0 259 2.2 261 6.5 270.5 11.5 279 24 295.2 22.8 297.2 20.8 297.8 0 297.8 0 624.8 1249.8 624.8Z";

const Clip = ({ id, height, path }: { id: string; height: number; path: string }) => (
  <svg width="0" height="0" className={s.outline}><clipPath id={id} clipPathUnits="objectBoundingBox"><path transform={`scale(.0008 ${1 / height})`} d={path} /></clipPath></svg>
);

/** B. The title stands behind a sunlit pile. Every kilo makes the pile a little higher. */
export function Heap({ poster }: { poster: Poster }) {
  const { t } = useShop();
  const { quantityOf } = useOrder();
  return (
    <section className={s.heap} style={{ "--lift": Math.min(quantityOf(poster.slug), 4) } as React.CSSProperties}>
      <Ink className={s.pink} />
      <h2>{t(poster.title)}</h2>
      <div className={s.scene} aria-hidden>
        <Clip id="heap" height={625} path={SKYLINE} />
        <div className={s.pile}><Image loader={unsplash(HEAP)} src={HEAP.id} alt="" width={1250} height={625} sizes="(min-width: 60rem) 104vw, 215vw" draggable={false} style={{ clipPath: "url(#heap)" }} /></div>
      </div>
      <Take poster={poster} words={s.words} star={s.star} />
    </section>
  );
}

/** A round sheet of torn paper. `rim` makes it smaller, so white shows around the ink. */
function disc(seed: number, rim = 0) {
  let state = seed;
  const jag = () => (state = (state * 16807) % 2147483647) / 2147483647 - 0.5;
  return Array.from({ length: 150 }, (_, i) => {
    const turn = (i / 150) * 2 * Math.PI, reach = 48.4 - rim + 0.7 * Math.sin(turn * 2 + 1) + 0.45 * Math.sin(turn * 3.0 + 4) + 0.25 * Math.sin(turn * 7) + jag() * (rim ? 0.35 : 0.8);
    return `${(50 + Math.cos(turn) * reach).toFixed(2)}% ${(50 + Math.sin(turn) * reach).toFixed(2)}%`;
  }).join(", ");
}

/** C. One whole orange on a torn paper sun. Every kilo rolls it on a little. */
export function BigOne({ poster }: { poster: Poster }) {
  const { t } = useShop();
  const { quantityOf } = useOrder();
  const { photo, cut, height, food, title } = poster;
  return (
    <section className={s.one} style={{ "--roll": quantityOf(poster.slug) } as React.CSSProperties}>
      <Ink className={s.navy} />
      <div className={s.scene} aria-hidden>
        <Clip id="one" height={height} path={food} />
        <div className={s.disc}><div className={s.white} style={{ clipPath: `polygon(${disc(7)})` }} /><div className={s.sheet} style={{ clipPath: `polygon(${disc(31, 0.9)})` }}><Ink className={s.pink} /></div></div>
      </div>
      <h2>{t(title)}</h2>
      <div className={s.scene} aria-hidden>
        <div className={s.fruit}><div className={s.turn}><Image loader={unsplash({ cut })} src={photo} alt="" width={1250} height={height} sizes="(min-width: 60rem) 49vw, 100vw" draggable={false} style={{ clipPath: "url(#one)" }} /></div></div>
      </div>
      <Take poster={poster} words={s.words} star={s.star} />
    </section>
  );
}
