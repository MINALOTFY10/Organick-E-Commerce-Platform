import { tornSheet, SHEET_RIM } from "@/components/paper/torn";
import { Link } from "@/i18n/navigation";
import type { ShelfProduct } from "@/lib/shop/shelf";
import { useLang } from "@/lib/shop/use-lang";
import { PriceStar } from "./price-star";
import { FoodPicture, isPaleAtFoot, isPrint, type Frame } from "./food-picture";
import { letterSize, linesOf } from "./giant-name";
import { Was } from "./tag";
import s from "./crate.module.css";

export interface Place {
  /** How many of the twelve columns it takes on a wide screen. */
  columns: number;
  /** Two in a row on a phone. */
  half?: boolean;
  /** In the first or the last row of a phone, where the paper of the next sheet lies over it. */
  first?: boolean;
  last?: boolean;
}

interface CrateProps { product: ShelfProduct; place: Place; seed: number; tool?: React.ReactNode }

/** A full crate: the food from edge to edge, and its name stands in it. */
export function Crate({ product, place: { columns, half, first, last }, seed, tool }: CrateProps) {
  const { t, lang } = useLang();
  const name = t(product.name), lines = linesOf(name);
  const frame: Frame = { phone: half ? [52, 72] : [102, 66], wide: [(columns * 100) / 12 + 1, 33] };
  return (
    <li className={s.place} style={{ "--columns": columns, "--size": letterSize(lines, lang) } as React.CSSProperties} data-half={half || undefined} data-first={first} data-last={last} data-print={isPrint(product) || undefined} data-pale={isPaleAtFoot(product) || undefined}>
      <div className={s.lift}><div className={s.white} style={{ clipPath: `polygon(${tornSheet(seed)})` }} /></div>
      <Link href={`/products/${product.slug}`} className={s.crate} style={{ clipPath: `polygon(${tornSheet(seed + 28, SHEET_RIM)})` }}>
        <FoodPicture product={product} frame={frame} />
        <h3>{lines.map((line) => <span key={line}>{line} </span>)}</h3>
      </Link>
      <div className={s.price}><PriceStar product={product} /></div>
      {tool && <div className={s.tool}>{tool}</div>}
      <div className={s.was}><Was product={product} /></div>
    </li>
  );
}
