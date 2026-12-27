import { useTranslations } from "next-intl";
import { isPale } from "@/components/shop/food-picture";
import { FoodStage, useFront } from "@/components/shop/food-stage";
import { SlipPage } from "@/components/shop/slip-page";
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
    <SlipPage title={copy("basket")} pale={isPale(stage.front)} photos={<FoodStage {...stage} products={products} frame={{ phone: [100, 88], wide: [100, 60] }} eager />}>
      <ul className={s.lines}>
        {items.map(({ line, product }) => (
          <li key={line.slug} onPointerEnter={() => { point(line.slug); choose(line.slug); }} onFocus={() => choose(line.slug)}>
            <h2>{product.category ? <Link href={`/products/${line.slug}`}>{t(product.name)}</Link> : t(product.name)}{product.size && <small>{t(product.size)}</small>}</h2>
            <LinePrice line={line} soldOut={product.soldOut} />
            <Stepper product={product} />
          </li>
        ))}
      </ul>
      {sum}
    </SlipPage>
  );
}
