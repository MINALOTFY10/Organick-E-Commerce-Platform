import { Ink } from "@/components/paper/ink";
import { JOIN, SEAM, tornStrip } from "@/components/paper/torn";
import type { Shelf, ShelfProduct } from "@/lib/shop/shelf";
import { useLang } from "@/lib/shop/use-lang";
import { Crate, type Place } from "./crate";
import grid from "./crate.module.css";
import s from "./more.module.css";

/** How one, two or three crates fill the row. On a phone three stand as one and two. */
const PLACES: Place[][] = [
  [{ columns: 12, first: true, last: true }],
  [{ columns: 7, half: true, first: true, last: true }, { columns: 5, half: true, first: true, last: true }],
  [{ columns: 4, first: true }, { columns: 5, half: true, last: true }, { columns: 3, half: true, last: true }],
];

/** Food of the same kind that is still there. */
export function More({ product, shelf }: { product: ShelfProduct; shelf: Shelf }) {
  const { lang } = useLang();
  const others = shelf.products.filter((one) => one.category === product.category && one.slug !== product.slug && !one.soldOut).slice(0, PLACES.length);
  const kind = shelf.categories.find(({ slug }) => slug === product.category);
  if (others.length === 0 || !kind) return null;
  const places = PLACES[others.length - 1];
  return (
    <section className={s.more} style={JOIN as React.CSSProperties} aria-labelledby="more">
      <div className={s.title}>
        <div className={s.lift}><div className={s.sheet} style={{ clipPath: `polygon(${tornStrip(SEAM.lean, 26)})` }} /></div>
        <div className={s.sheet} style={{ clipPath: `polygon(${tornStrip(SEAM.lean, 50, SEAM.rim)})` }}><Ink className={s.ink} /></div>
        <h2 id="more">{lang === "ar" ? `${kind.name.ar} كمان` : `More ${kind.name.en.toLowerCase()}`}</h2>
      </div>
      <ul className={grid.grid}>{others.map((one, at) => <Crate key={one.slug} product={one} place={places[at]} seed={at + 5} />)}</ul>
    </section>
  );
}
