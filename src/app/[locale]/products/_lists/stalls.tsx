import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Ink } from "@/components/paper/ink";
import { SHEET_RIM, tornSheet, SEAM, tornTop } from "@/components/paper/torn";
import { Stepper } from "@/components/shop/stepper";
import { Link } from "@/i18n/navigation";
import { inGroups, type Category, type Shelf, type ShelfProduct } from "@/lib/shop/shelf";
import { useLang } from "@/lib/shop/use-lang";
import { FoodPicture, isPale } from "../_parts/food-picture";
import { SAY } from "../_parts/say";
import { Was } from "../_parts/tag";
import { useHref } from "../_parts/use-href";
import s from "./stalls.module.css";

/** One stall fills the screen: its food, its name in giant letters, and its torn price list. Press a line and that food comes to the front. */
function Stall({ category, products, seed }: { category: Category; products: ShelfProduct[]; seed: number }) {
  const { t, price } = useLang();
  const hrefOf = useHref();
  // The last one is in front. The one before it stays under it until its photo is there
  const [chosen, setChosen] = useState<string[]>([]);
  const [pointedAt, setPointedAt] = useState<string[]>([]);
  const front = products.find(({ slug }) => slug === chosen.at(-1)) ?? products[0], before = chosen.at(-2) ?? products[0].slug;
  const edges = { "--edge-white": `polygon(${tornTop(SEAM.lean, seed)})`, "--edge-photo": `polygon(${tornTop(SEAM.lean, seed + 24, SEAM.rim)})` } as React.CSSProperties;
  return (
    <section className={s.stall} style={edges} aria-labelledby={`kind-${category.slug}`} data-pale={isPale(front) || undefined}>
      <div className={s.lift}><div className={s.white} /></div>
      <div className={s.photos}>
        {products.filter((product) => product === front || product.slug === before || pointedAt.includes(product.slug)).map((product) => (
          <div key={product.slug} data-place={product === front ? "front" : product.slug === before ? "before" : undefined}><FoodPicture product={product} frame={{ phone: [100, 120], wide: [100, 60] }} /></div>
        ))}
      </div>
      <h2 id={`kind-${category.slug}`}>{t(category.name)}</h2>
      <div className={s.slip}>
        <div className={s.small}><div className={s.sheet} style={{ clipPath: `polygon(${tornSheet(seed + 5)})` }} /></div>
        <div className={s.sheet} style={{ clipPath: `polygon(${tornSheet(seed + 31, SHEET_RIM)})` }}><Ink className={s.pink} sizes="(min-width: 60rem) 45vw, 100vw" /></div>
        <ul>
          {products.map((product) => (
            <li key={product.slug} data-chosen={product === front || undefined}>
              <h3><button type="button" aria-expanded={product === front} onClick={() => product !== front && setChosen((all) => [...all, product.slug])}
                onPointerEnter={() => setPointedAt((all) => (all.includes(product.slug) ? all : [...all, product.slug]))}>{t(product.name)} <ChevronDown aria-hidden /></button></h3>
              <b>{price(product.price)}</b>
              <Stepper product={product} />
              {product === front && (
                <p>
                  {t(product.about)} {product.size && <span>{t(product.size)}.</span>} <Was product={product} />
                  <Link href={hrefOf(product.slug)} aria-label={`${t(SAY.about)}: ${t(product.name)}`}>{t(SAY.about)}</Link>
                </p>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** A street of stalls, one for each kind of food. */
export function Stalls({ shelf, products }: { shelf: Shelf; products: ShelfProduct[] }) {
  return <div className={s.street}>{inGroups(shelf, products).map(({ category, products: items }, at) => <Stall key={category.slug} category={category} products={items} seed={at * 13 + 19} />)}</div>;
}
