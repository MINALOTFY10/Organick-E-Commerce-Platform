import { ChevronDown } from "lucide-react";
import { Ink } from "@/components/paper/ink";
import { SHEET_RIM, tornSheet, SEAM, tornTop } from "@/components/paper/torn";
import { isPale } from "@/components/shop/food-picture";
import { FoodStage, useFront } from "@/components/shop/food-stage";
import { Stepper } from "@/components/shop/stepper";
import { Was } from "@/components/shop/tag";
import { Link } from "@/i18n/navigation";
import type { ShelfProduct } from "@/lib/shop/shelf";
import { useLang } from "@/lib/shop/use-lang";
import { SAY } from "../_parts/say";
import s from "./stall.module.css";

interface StallProps {
  id: string;
  title: string;
  products: ShelfProduct[];
  /** Gives each stall its own torn edges. */
  seed: number;
  /** The stall is the whole page, so its name is the title of the page. */
  alone?: boolean;
  /** Every line has its old price, not only the one that is open. */
  offers?: boolean;
}

/** One stall fills the screen: its food, its name in giant letters, and its torn price list. Press a line and that food comes to the front. */
export function Stall({ id, title, products, seed, alone, offers }: StallProps) {
  const { t, price } = useLang();
  const { choose, point, ...stage } = useFront(products), { front } = stage;
  const Title = alone ? "h1" : "h2", Food = alone ? "h2" : "h3";
  const edges = { "--edge-white": `polygon(${tornTop(SEAM.lean, seed)})`, "--edge-photo": `polygon(${tornTop(SEAM.lean, seed + 24, SEAM.rim)})` } as React.CSSProperties;
  return (
    <section className={s.stall} style={edges} aria-labelledby={id} data-pale={isPale(front) || undefined}>
      <div className={s.lift}><div className={s.white} /></div>
      <div className={s.photos}>
        <FoodStage {...stage} products={products} frame={{ phone: [100, 120], wide: [100, 60] }} />
      </div>
      <Title id={id} className={s.name}>{title}</Title>
      <div className={s.slip}>
        <div className={s.small}><div className={s.sheet} style={{ clipPath: `polygon(${tornSheet(seed + 5)})` }} /></div>
        <div className={s.sheet} style={{ clipPath: `polygon(${tornSheet(seed + 31, SHEET_RIM)})` }}><Ink className={s.pink} sizes="(min-width: 60rem) 45vw, 100vw" /></div>
        <ul>
          {products.map((product) => (
            <li key={product.slug} data-chosen={product === front || undefined}>
              <Food className={s.food}><button type="button" aria-expanded={product === front} onClick={() => choose(product.slug)} onPointerEnter={() => point(product.slug)}>{t(product.name)} <ChevronDown aria-hidden /></button></Food>
              <div className={s.price}><b>{price(product.price)}</b>{offers && <> <Was product={product} /></>}</div>
              <Stepper product={product} />
              {product === front && (
                <p>
                  {t(product.about)} {product.size && <span>{t(product.size)}.</span>} {!offers && <Was product={product} />}
                  <Link href={`/products/${product.slug}`} aria-label={`${t(SAY.about)}: ${t(product.name)}`}>{t(SAY.about)}</Link>
                </p>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
