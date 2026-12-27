import { Ink } from "@/components/paper/ink";
import { JOIN, SEAM, tornStrip } from "@/components/paper/torn";
import type { Shelf, ShelfProduct } from "@/lib/shop/shelf";
import { useLang } from "@/lib/shop/use-lang";
import { Crate } from "../_parts/crate";
import grid from "../_parts/crate.module.css";
import wall from "../_lists/wall.module.css";
import { placesOf } from "../_parts/crates";

const MOST = 3;

/** Food of the same kind that is still there. */
export function More({ product, shelf }: { product: ShelfProduct; shelf: Shelf }) {
  const { lang } = useLang();
  const others = shelf.products.filter((one) => one.category === product.category && one.slug !== product.slug && !one.soldOut).slice(0, MOST);
  const kind = shelf.categories.find(({ slug }) => slug === product.category);
  if (others.length === 0 || !kind) return null;
  const places = placesOf(others.length);
  return (
    <section className={wall.wall} style={JOIN as React.CSSProperties} aria-labelledby="more">
      <div className={wall.title} data-ink="blue">
        <div className={wall.lift}><div className={wall.sheet} style={{ clipPath: `polygon(${tornStrip(SEAM.lean, 26)})` }} /></div>
        <div className={wall.sheet} style={{ clipPath: `polygon(${tornStrip(SEAM.lean, 50, SEAM.rim)})` }}><Ink className={wall.ink} /></div>
        <h2 id="more">{lang === "ar" ? `${kind.name.ar} كمان` : `More ${kind.name.en.toLowerCase()}`}</h2>
      </div>
      <ul className={grid.grid}>{others.map((one, at) => <Crate key={one.slug} product={one} place={places[at]} seed={at + 5} />)}</ul>
    </section>
  );
}
