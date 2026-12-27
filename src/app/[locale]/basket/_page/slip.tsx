import { useTranslations } from "next-intl";
import { Ink } from "@/components/paper/ink";
import { SHEET_RIM, tornSheet } from "@/components/paper/torn";
import { isPale } from "@/components/shop/food-picture";
import { FoodStage, useFront } from "@/components/shop/food-stage";
import { Stepper } from "@/components/shop/stepper";
import { Link } from "@/i18n/navigation";
import { useLang } from "@/lib/shop/use-lang";
import type { Item } from "@/components/order/items";
import { LinePrice } from "./line-price";
import s from "./slip.module.css";

/** The food fills the screen, and the basket is the torn slip over it. The line that you touch brings its food to the front. */
export function Slip({ items, sum }: { items: Item[]; sum: React.ReactNode }) {
  const { t } = useLang();
  const copy = useTranslations("shop");
  const products = items.map(({ product }) => product);
  const { choose, point, ...stage } = useFront(products);
  return (
    <section className={s.basket} data-pale={isPale(stage.front) || undefined}>
      <div className={s.photos}><div><FoodStage {...stage} products={products} frame={{ phone: [100, 88], wide: [100, 60] }} eager /></div></div>
      <h1>{copy("basket")}</h1>
      <div className={s.slip} data-ground="pink">
        <div className={s.shadow}><div className={s.sheet} style={{ clipPath: `polygon(${tornSheet(17)})` }} /></div>
        <div className={s.sheet} style={{ clipPath: `polygon(${tornSheet(43, SHEET_RIM)})` }}><Ink className={s.pink} sizes="(min-width: 60rem) 50vw, 100vw" /></div>
        <ul>
          {items.map(({ line, product }) => (
            <li key={line.slug} onPointerEnter={() => { point(line.slug); choose(line.slug); }} onFocus={() => choose(line.slug)}>
              <h2>{product.category ? <Link href={`/products/${line.slug}`}>{t(product.name)}</Link> : t(product.name)}{product.size && <small>{t(product.size)}</small>}</h2>
              <LinePrice line={line} soldOut={product.soldOut} />
              <Stepper product={product} />
            </li>
          ))}
        </ul>
        {sum}
      </div>
    </section>
  );
}
