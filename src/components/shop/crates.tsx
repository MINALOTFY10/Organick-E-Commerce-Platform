import { Ink } from "@/components/paper/ink";
import { JOIN, SEAM, tornStrip } from "@/components/paper/torn";
import type { ShelfProduct } from "@/lib/shop/shelf";
import { Crate, type Place } from "./crate";
import grid from "./crate.module.css";
import s from "./crates.module.css";

/** How one, two or three crates fill a row. On a phone three stand as one and two. */
const ROWS: Omit<Place, "first" | "last">[][] = [
  [{ columns: 12 }],
  [{ columns: 7, half: true }, { columns: 5, half: true }],
  [{ columns: 4 }, { columns: 5, half: true }, { columns: 3, half: true }],
];

/** Rows of three, and what is left fills the last row. */
export function placesOf(count: number): Place[] {
  return Array.from({ length: count }, (_, at) => {
    const row = Math.floor(at / 3), inRow = Math.min(3, count - row * 3), place = ROWS[inRow - 1][at % 3];
    const isAbove = inRow < 3 || at % 3 === 0, isBelow = inRow < 3 || at % 3 > 0;
    return { ...place, first: row === 0 && isAbove, last: row === Math.floor((count - 1) / 3) && isBelow };
  });
}

interface CratesProps { id: string; title: string; products: ShelfProduct[]; seed?: number; /** Stands on every crate. */ tool?: (product: ShelfProduct) => React.ReactNode }

/** Full crates of food under a giant title. */
export function Crates({ id, title, products, seed = 5, tool }: CratesProps) {
  const places = placesOf(products.length);
  return (
    <section className={s.more} style={JOIN as React.CSSProperties} aria-labelledby={id}>
      <div className={s.title}>
        <div className={s.lift}><div className={s.sheet} style={{ clipPath: `polygon(${tornStrip(SEAM.lean, 26)})` }} /></div>
        <div className={s.sheet} style={{ clipPath: `polygon(${tornStrip(SEAM.lean, 50, SEAM.rim)})` }}><Ink className={s.ink} /></div>
        <h2 id={id}>{title}</h2>
      </div>
      <ul className={grid.grid}>{products.map((one, at) => <Crate key={one.slug} product={one} place={places[at]} seed={at + seed} tool={tool?.(one)} />)}</ul>
    </section>
  );
}
