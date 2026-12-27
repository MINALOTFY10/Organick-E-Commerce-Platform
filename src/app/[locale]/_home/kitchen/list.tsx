import { useState } from "react";
import { useLang } from "@/lib/shop/use-lang";
import { Ink } from "@/components/paper/ink";
import { laidEdges } from "@/components/paper/laid";
import { scrap, tornBeside, tornFoot } from "@/components/paper/torn";
import { useShop } from "@/components/shop/shop-provider";
import { Stepper } from "@/components/shop/stepper";
import { FoodPhoto, viewOf, type View } from "./food-photo";
import { foodOf, type FoodSlug } from "./foods";
import { AllFood } from "./all-food";
import { Title } from "./title";
import s from "./list.module.css";

/** `front` is the food that lies over the torn edge of the list. */
interface Item { slug: FoodSlug; view: View; flip?: boolean; front: string[] }

export const ITEMS: Item[] = [
  { slug: "tomatoes", view: { zoom: 1.23, x: 310, y: 590, at: [0.065, 0.67] }, front: ["L"] },
  { slug: "free-range-eggs", view: { zoom: 1.33, x: 185, y: 676, at: [0.065, 0.63] }, flip: true, front: ["f"] },
  { slug: "natural-yogurt", view: { zoom: 1.17, x: 185, y: 1333, at: [0, 0.94] }, front: ["bowl", "spoon"] },
  { slug: "cucumbers", view: { zoom: 1.24, x: 200, y: 420, at: [0.065, 0.49] }, front: ["a"] },
  { slug: "fresh-cow-milk", view: { zoom: 1.43, x: 419, y: 271, at: [0.045, 0.08] }, front: ["bottle"] },
  { slug: "strawberries", view: { zoom: 1.26, x: 660, y: 490, at: [0.065, 0.65] }, front: ["a"] },
  { slug: "forest-honey", view: { zoom: 1.06, x: 322, y: 1554, at: [0.19, 0.965] }, flip: true, front: ["jar", "dipper"] },
  { slug: "medjool-dates", view: { zoom: 1.57, x: 690, y: 520, at: [0.065, 0.62] }, front: ["b", "c"] },
  { slug: "cardamom-rusk", view: { zoom: 1.1, x: 430, y: 590, at: [0.065, 0.7] }, front: ["a", "b", "c"] },
  { slug: "unsalted-butter", view: { zoom: 1.26, x: 205, y: 1500, at: [-0.055, 0.58] }, front: ["bowl"] },
];

/** The photo's frame in list.module.css, in hundredths of the screen's width. */
const FRAMES = { phone: [62, 82], wide: [46, 57] };

const sizesOf = ({ slug, view: { zoom = 1 } }: Item) => {
  const [phone, wide] = [FRAMES.phone, FRAMES.wide].map(([width, height]) => Math.round(Math.max(width, (height * 1250) / foodOf(slug).height) * zoom));
  return `(min-width: 60rem) ${wide}vw, ${phone}vw`;
};

const EDGES = {
  ...laidEdges(19, 1),
  "--foot-edge": `polygon(${tornFoot(37)})`, "--foot-ink": `polygon(${tornFoot(71)})`,
  "--side-edge": `polygon(${tornBeside(0.4, 23)})`, "--side-ink": `polygon(${tornBeside(0.4, 61, 0.7)})`,
} as React.CSSProperties;

/** All ten photos in one place. Only the chosen one is seen. */
function Photos({ shown, front }: { shown: FoodSlug; front?: boolean }) {
  return (
    <div className={s.frame}>
      {ITEMS.map((item) => (
        <div key={item.slug} className={s.food} data-shown={item.slug === shown || undefined} style={viewOf(item.slug, item.view)}>
          <FoodPhoto slug={item.slug} flip={item.flip} sizes={sizesOf(item)} front={front ? item.front : undefined} />
        </div>
      ))}
    </div>
  );
}

function Row({ slug, seed, shown, onShow }: { slug: FoodSlug; seed: number; shown: boolean; onShow: () => void }) {
  const { t, price } = useLang();
  const { goods, makers } = useShop(), product = goods[slug];
  return (
    <li data-shown={shown || undefined} onPointerEnter={(event) => event.pointerType === "mouse" && onShow()} onFocus={onShow}>
      <h3>
        <button type="button" aria-pressed={shown} onClick={onShow}>
          <span className={s.mark} style={{ clipPath: `polygon(${scrap(seed)})` }} aria-hidden />
          <span>{t(product.name)}</span>
        </button>
      </h3>
      <p><b>{price(product.price)}</b> <span>{t(makers[foodOf(slug).maker].name)}</span></p>
      <Stepper product={product} />
    </li>
  );
}

/** Ten big names on torn paper, and one big photo that follows the name you touch. */
export function List() {
  const [shown, setShown] = useState(ITEMS[0].slug);
  return (
    <section className={s.list} style={EDGES}>
      <div className={s.lift}><div className={s.white} data-edge="top" /></div>
      <div className={s.inside}>
        <Ink className={s.pink} />
        <div className={s.panel}>
          <div className={s.lift}><div className={s.white} data-edge="foot" /></div>
          <div className={s.view}>
            <div className={s.scene} aria-hidden>
              <Photos shown={shown} />
              <div className={s.lift}><div className={s.white} data-edge="side" /></div>
              <div className={s.paper}><Ink className={s.pink} /></div>
              <Photos shown={shown} front />
            </div>
            <Title />
          </div>
        </div>
        <ul>{ITEMS.map(({ slug }, at) => <Row key={slug} slug={slug} seed={31 + at * 17} shown={slug === shown} onShow={() => setShown(slug)} />)}</ul>
        <AllFood className={s.all} />
      </div>
    </section>
  );
}
