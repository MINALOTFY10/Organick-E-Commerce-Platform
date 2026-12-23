"use client";

import Image from "next/image";
import { findProduct, type Product } from "../../_shared/catalog";
import { useShop } from "../../_shared/shop-provider";
import { MAKERS } from "../../boards/_shared/makers";
import { Ink } from "../_paper/ink";
import { scrap, tornStrip } from "../_paper/torn";
import { useOrder } from "../_parts/order-provider";
import { Stepper } from "../_parts/stepper";
import { unsplash } from "../_photos/photos";
import { CRATES, type Crate } from "./crates";
import s from "./stall.module.css";

const TITLE = { en: "And for the kitchen", ar: "وللمطبخ كمان" };
const TITLE_EDGE = { "--sheet": tornStrip(0.9, 19) } as React.CSSProperties;

/** A paper price sign, the way fruit sellers stick them in. It turns blue when you have taken some. */
function Sign({ product, maker, seed }: { product: Product; maker: Crate["maker"]; seed: number }) {
  const { t, price } = useShop();
  const { quantityOf } = useOrder();
  return (
    <div className={s.sign} data-taken={quantityOf(product.slug) > 0 || undefined}>
      <div className={s.lift}><div className={s.paper} style={{ clipPath: `polygon(${scrap(seed)})` }}><Ink className={s.print} sizes="24rem" /></div></div>
      <h3>{t(product.name)}</h3>
      <p>{t(MAKERS[maker].name)}</p>
      <div className={s.row}><b>{price(product.price)}</b><Stepper product={product} /></div>
    </div>
  );
}

function CrateOf({ crate, product, seed }: { crate: Crate; product: Product; seed: number }) {
  const { sign, at, height } = crate;
  const place = {
    "--ratio": 1250 / height, "--zoom": crate.zoom, "--x": sign.x / 1250, "--y": sign.y / height, "--at-x": at.x, "--at-y": at.y,
    "--turn": `${sign.turn}deg`, "--hidden": (sign.hidden ?? 0) / 1250, "--light": crate.light ?? 1,
  } as React.CSSProperties;
  const photo = (front?: boolean) => (
    <Image loader={unsplash({})} src={crate.photo} alt="" width={1250} height={height} sizes={`(min-width: 60rem) ${crate.columns * 10}vw, ${crate.columns > 4 ? 120 : 75}vw`} className={front ? s.front : undefined} style={front ? { clipPath: `url(#front-${crate.slug})` } : undefined} />
  );
  return (
    <li className={s.crate} data-columns={crate.columns}>
      <div className={s.view} style={place}>
        {photo()}
        <Sign product={product} maker={crate.maker} seed={seed} />
        {crate.front && (
          <>
            <svg width="0" height="0" aria-hidden><clipPath id={`front-${crate.slug}`} clipPathUnits="objectBoundingBox"><path transform={`scale(.0008 ${1 / height})`} d={crate.front} /></clipPath></svg>
            {photo(true)}
          </>
        )}
      </div>
    </li>
  );
}

/** The groceries as a market stall: full crates side by side, each with its price sign. */
export function Stall() {
  const { t } = useShop();
  return (
    <section className={s.stall}>
      <div className={s.title} style={TITLE_EDGE}>
        <div className={s.lift}><div className={s.strip} /></div>
        <h2>{t(TITLE)}</h2>
      </div>
      <ul>
        {CRATES.map((crate, at) => {
          const product = findProduct(crate.slug);
          return product && <CrateOf key={crate.slug} crate={crate} product={product} seed={31 + at * 17} />;
        })}
      </ul>
    </section>
  );
}
