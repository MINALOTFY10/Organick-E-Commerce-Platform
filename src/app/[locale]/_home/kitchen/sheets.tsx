import { useLang } from "@/lib/shop/use-lang";
import { Ink } from "@/components/paper/ink";
import { laidEdges } from "@/components/paper/laid";
import { JOIN, SHEET_RIM, tornBeside, tornOver, tornSheet } from "@/components/paper/torn";
import { useShop } from "@/components/shop/shop-provider";
import { Stepper } from "@/components/shop/stepper";
import { FoodPhoto, viewOf, type View } from "./food-photo";
import { foodOf, type FoodSlug } from "./foods";
import { AllFood } from "./all-food";
import { Title } from "./title";
import s from "./sheets.module.css";

interface Sheet {
  slug: FoodSlug;
  tone: "blue" | "deep" | "pink" | "tint";
  /** The paper lies beside the photo, on a wider sheet. The others have it above the photo. */
  beside?: boolean;
  /** Width of the photo, in hundredths of the sheet. */
  wide: number;
  view: Omit<View, "zoom">;
  flip?: boolean;
  /** Where the paper ends, from 0 to 1. */
  tear: number;
  /** The food that rises over the paper. */
  front: string[];
  en: string[];
  ar: string[];
}

export const SHEETS: Sheet[] = [
  { slug: "tomatoes", tone: "blue", beside: true, wide: 145, view: { x: 310, y: 590, at: [0.47, 0.64] }, tear: 0.47, front: ["L"], en: ["Tomatoes"], ar: ["طماطم"] },
  { slug: "free-range-eggs", tone: "tint", wide: 195, view: { x: 620, y: 370, at: [0.5, 0.5] }, tear: 0.64, front: ["a", "b", "c", "d", "e", "f"], en: ["Free range", "eggs"], ar: ["بيض بلدي"] },
  { slug: "cucumbers", tone: "deep", wide: 187, view: { x: 760, y: 455, at: [0.5, 0.47] }, tear: 0.64, front: ["b", "c", "d", "e", "f"], en: ["Cucumbers"], ar: ["خيار"] },
  { slug: "natural-yogurt", tone: "blue", wide: 100, view: { x: 625, y: 1333, at: [0.5, 0.955] }, tear: 0.63, front: ["bowl", "spoon"], en: ["Natural", "yogurt"], ar: ["زبادي طبيعي"] },
  { slug: "strawberries", tone: "pink", wide: 189, view: { x: 690, y: 355, at: [0.5, 0.43] }, tear: 0.61, front: ["a", "b", "c", "d", "e", "f", "g", "h", "i"], en: ["Strawberries"], ar: ["فراولة"] },
  { slug: "forest-honey", tone: "deep", wide: 100, view: { x: 625, y: 1554, at: [0.5, 0.965] }, flip: true, tear: 0.68, front: ["jar", "dipper"], en: ["Raw honey"], ar: ["عسل نحل خام"] },
  { slug: "unsalted-butter", tone: "pink", wide: 118, view: { x: 695, y: 1772, at: [0.5, 0.93] }, tear: 0.7, front: ["bowl"], en: ["Unsalted", "butter"], ar: ["زبدة غير مملحة"] },
  { slug: "medjool-dates", tone: "tint", wide: 195, view: { x: 650, y: 370, at: [0.5, 0.49] }, tear: 0.65, front: ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n"], en: ["Medjool", "dates"], ar: ["بلح مجدول"] },
  { slug: "fresh-cow-milk", tone: "blue", wide: 122, view: { x: 673, y: 1143, at: [0.65, 0.93] }, flip: true, tear: 0.66, front: ["bottle", "tray", "cookies"], en: ["Fresh cow", "milk"], ar: ["لبن بقري طازة"] },
  { slug: "cardamom-rusk", tone: "pink", wide: 167, view: { x: 570, y: 290, at: [0.5, 0.49] }, tear: 0.63, front: ["a", "b", "c", "d", "e", "f"], en: ["Cardamom", "rusk"], ar: ["بقسماط بالحبهان"] },
];

/** The paper covers the start of the sheet, or its top: that is a tear over the bottom, turned around. */
const paper = (beside: boolean | undefined, seed: number, rim = 0) =>
  `polygon(${beside ? tornBeside(2.2, seed, rim) : tornOver(1.6, seed, -rim).replace("100% 100%, 0% 100%", "100% 0%, 0% 0%")})`;

/** White paper with a torn edge, and the same sheet a little smaller on top. */
function Torn({ seed, children }: { seed: number; children: React.ReactNode }) {
  return (
    <>
      <div className={s.lift}><div className={s.white} style={{ clipPath: `polygon(${tornSheet(seed)})` }} /></div>
      <div className={s.inside} style={{ clipPath: `polygon(${tornSheet(seed + 28, SHEET_RIM)})` }}>{children}</div>
    </>
  );
}

function SheetOf({ sheet, seed }: { sheet: Sheet; seed: number }) {
  const { t, price, lang } = useLang();
  const { slug, tone, beside, wide, view, flip, tear, front } = sheet;
  const { goods, makers } = useShop(), product = goods[slug];
  const place = { ...viewOf(slug, view), "--wide": wide, "--tear": tear } as React.CSSProperties;
  const photo = { slug, flip, sizes: `(min-width: 60rem) ${Math.round(wide * (beside ? 0.43 : 0.26))}vw, ${Math.round(wide * (beside ? 1 : 0.6))}vw` };
  return (
    <li data-tone={tone} data-beside={beside} style={place}>
      <Torn seed={seed}>
        <div className={s.scene}>
          <div className={s.frame}><FoodPhoto {...photo} /></div>
          <div className={s.lift}><div className={s.white} style={{ clipPath: paper(beside, seed * 29) }} /></div>
          <div className={s.paper} style={{ clipPath: paper(beside, seed * 37, 1) }}><Ink className={s.ink} sizes="40rem" /></div>
          <div className={s.frame}><FoodPhoto {...photo} front={front} /></div>
        </div>
        <div className={s.words}>
          <h3>{sheet[lang].map((line) => <span key={line}>{line} </span>)}</h3>
          <p><b>{price(product.price)}</b> {t(makers[foodOf(slug).maker].name)}</p>
          <Stepper product={product} />
        </div>
      </Torn>
    </li>
  );
}

/** Ten sheets of coloured paper. The food rises over the torn edge. */
export function Sheets() {
  return (
    <section className={s.sheets} style={{ ...laidEdges(19, 1), ...JOIN } as React.CSSProperties}>
      <div className={s.lift}><div className={s.white} /></div>
      <div className={s.all}>
        <div className={s.title} data-tone="pink"><Torn seed={2}><Ink className={s.ink} sizes="40rem" /><Title /><AllFood className={s.food} /></Torn></div>
        <ul>{SHEETS.map((sheet, at) => <SheetOf key={sheet.slug} sheet={sheet} seed={at + 3} />)}</ul>
      </div>
    </section>
  );
}
