import { Ink } from "@/components/paper/ink";
import { JOIN, SEAM, tornStrip } from "@/components/paper/torn";
import { inGroups, type Shelf, type ShelfProduct } from "@/lib/shop/shelf";
import { useLang } from "@/lib/shop/use-lang";
import { Crate } from "../_parts/crate";
import { placesOf } from "../_parts/crates";
import grid from "../_parts/crate.module.css";
import s from "./wall.module.css";

/** Full crates from wall to wall. A torn strip with a giant word begins each kind of food. */
export function Wall({ shelf, products }: { shelf: Shelf; products: ShelfProduct[] }) {
  const { t } = useLang();
  return (
    <div className={s.wall} style={JOIN as React.CSSProperties}>
      {inGroups(shelf, products).map(({ category, products: items }, group) => {
        const places = placesOf(items.length), lean = group % 2 === 0 ? SEAM.lean : -SEAM.lean;
        return (
          <section key={category.slug} aria-labelledby={`kind-${category.slug}`}>
            <div className={s.title} data-ink={group % 2 === 0 ? "pink" : "blue"}>
              <div className={s.lift}><div className={s.sheet} style={{ clipPath: `polygon(${tornStrip(lean, 19 + group * 7)})` }} /></div>
              <div className={s.sheet} style={{ clipPath: `polygon(${tornStrip(lean, 43 + group * 7, SEAM.rim)})` }}><Ink className={s.ink} /></div>
              <h2 id={`kind-${category.slug}`}>{t(category.name)}</h2>
            </div>
            <ul className={grid.grid}>
              {items.map((product, at) => <Crate key={product.slug} product={product} place={places[at]} seed={group * 11 + at + 3} />)}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
