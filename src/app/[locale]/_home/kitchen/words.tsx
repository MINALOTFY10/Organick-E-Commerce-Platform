import { useLang } from "@/lib/shop/use-lang";
import { Ink } from "@/components/paper/ink";
import { JOIN, SEAM, SHEET_RIM, tornSheet, tornStrip } from "@/components/paper/torn";
import { PriceStar } from "@/components/shop/price-star";
import { useShop } from "@/components/shop/shop-provider";
import { AllFood } from "./all-food";
import { FoodPhoto, viewOf, type View } from "./food-photo";
import { foodOf, type FoodSlug } from "./foods";
import { Title } from "./title";
import s from "./words.module.css";

/** The name in the crate. `size` is a part of the crate's width, and the last line stands at the height `y` of the photo. */
interface Word { lines: string[]; size: number; y: number }

interface Crate {
  slug: FoodSlug;
  /** How many of the twelve columns it takes on a wide screen. */
  columns: number;
  /** Two in a row on a phone. */
  half?: boolean;
  /** The price and the maker stand at the bottom, because the name is at the top. */
  low?: boolean;
  /** For light photos: the name is blue. */
  blue?: boolean;
  view: View;
  flip?: boolean;
  /** The food in front of the name. */
  front: string[];
  en: Word;
  ar: Word;
}

/** The order fills the rows on a phone and on a wide screen. Bottles, jars and bowls get the tall crates, so they are seen whole. */
export const CRATES: Crate[] = [
  { slug: "tomatoes", columns: 7, view: { x: 625, y: 833, at: [0.5, 1] }, front: ["b1", "b2", "br", "bl"], en: { lines: ["Tomatoes"], size: 21, y: 712 }, ar: { lines: ["طماطم"], size: 30, y: 690 } },
  { slug: "free-range-eggs", columns: 5, half: true, view: { x: 560, y: 833, at: [0.5, 1] }, front: ["d", "e"], en: { lines: ["Free range", "eggs"], size: 19, y: 674 }, ar: { lines: ["بيض", "بلدي"], size: 26, y: 640 } },
  { slug: "fresh-cow-milk", columns: 3, half: true, low: true, blue: true, view: { x: 625, y: 30, at: [0.5, 0] }, front: ["bottle"], en: { lines: ["Fresh cow milk"], size: 14, y: 300 }, ar: { lines: ["لبن بقري طازة"], size: 16, y: 290 } },
  { slug: "strawberries", columns: 6, view: { x: 600, y: 833, at: [0.5, 1] }, front: ["b", "c", "e", "f"], en: { lines: ["Strawberries"], size: 16.4, y: 662 }, ar: { lines: ["فراولة"], size: 27, y: 640 } },
  { slug: "natural-yogurt", columns: 3, half: true, low: true, blue: true, view: { x: 640, y: 739, at: [0.5, 0.5] }, front: ["bowl", "spoon"], en: { lines: ["Natural yogurt"], size: 14.4, y: 290 }, ar: { lines: ["زبادي طبيعي"], size: 13.5, y: 262 } },
  { slug: "forest-honey", columns: 3, half: true, low: true, view: { x: 625, y: 1610, at: [0.5, 1] }, flip: true, front: ["jar", "dipper"], en: { lines: ["Raw honey"], size: 17, y: 280 }, ar: { lines: ["عسل نحل خام"], size: 14, y: 300 } },
  { slug: "cucumbers", columns: 6, view: { x: 625, y: 938, at: [0.5, 1] }, front: ["b", "e", "f"], en: { lines: ["Cucumbers"], size: 18.5, y: 752 }, ar: { lines: ["خيار"], size: 30, y: 740 } },
  { slug: "unsalted-butter", columns: 3, half: true, low: true, blue: true, view: { x: 695, y: 2140, at: [0.55, 1] }, front: ["bowl"], en: { lines: ["Unsalted", "butter"], size: 23, y: 1330 }, ar: { lines: ["زبدة", "غير مملحة"], size: 21, y: 1310 } },
  { slug: "medjool-dates", columns: 5, half: true, view: { zoom: 1.05, x: 600, y: 833, at: [0.5, 1] }, front: ["d", "e", "f", "g", "i", "k", "l", "m", "n"], en: { lines: ["Medjool", "dates"], size: 20, y: 614 }, ar: { lines: ["بلح", "مجدول"], size: 24, y: 590 } },
  { slug: "cardamom-rusk", columns: 7, view: { x: 600, y: 833, at: [0.5, 1] }, front: ["c", "d", "f"], en: { lines: ["Cardamom rusk"], size: 13.4, y: 670 }, ar: { lines: ["بقسماط بالحبهان"], size: 13.5, y: 615 } },
];

function CrateOf({ crate, seed }: { crate: Crate; seed: number }) {
  const { t, lang } = useLang();
  const { slug, view, flip, front, columns, half, low, blue } = crate, { lines, size, y } = crate[lang];
  const { goods, makers } = useShop(), product = goods[slug];
  const { maker, height } = foodOf(slug);
  const place = { ...viewOf(slug, view), "--columns": columns, "--size": size, "--line": y / height } as React.CSSProperties;
  const photo = { slug, flip, sizes: `(min-width: 60rem) ${columns * 9}vw, ${half ? 65 : 105}vw` };
  return (
    <li style={place} data-half={half} data-low={low} data-blue={blue}>
      <div className={s.lift}><div className={s.white} style={{ clipPath: `polygon(${tornSheet(seed)})` }} /></div>
      <div className={s.crate} style={{ clipPath: `polygon(${tornSheet(seed + 28, SHEET_RIM)})` }}>
        <div className={s.scene}><FoodPhoto {...photo} /></div>
        <h3>{lines.map((line) => <span key={line}>{line} </span>)}</h3>
        <div className={s.scene}><FoodPhoto {...photo} front={front} /></div>
        <p>{t(makers[maker].name)}</p>
      </div>
      <div className={s.price}><PriceStar product={product} /></div>
    </li>
  );
}

/** Full crates with the name of the food standing in them, behind the front row. */
export function Words() {
  return (
    <section className={s.words} style={JOIN as React.CSSProperties}>
      <div className={s.title}>
        <div className={s.lift}><div className={s.white} style={{ clipPath: `polygon(${tornStrip(SEAM.lean, 19)})` }} /></div>
        <div className={s.white} style={{ clipPath: `polygon(${tornStrip(SEAM.lean, 43, SEAM.rim)})` }}><Ink className={s.pink} /></div>
        <Title />
        <AllFood className={s.all} />
      </div>
      <ul>{CRATES.map((crate, at) => <CrateOf key={crate.slug} crate={crate} seed={at + 3} />)}</ul>
    </section>
  );
}
