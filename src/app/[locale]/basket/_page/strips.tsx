import { useTranslations } from "next-intl";
import { Ink } from "@/components/paper/ink";
import { Laid } from "@/components/paper/laid";
import { FoodPicture, isPale } from "@/components/shop/food-picture";
import { Stepper } from "@/components/shop/stepper";
import { Link } from "@/i18n/navigation";
import { useLang } from "@/lib/shop/use-lang";
import type { Item } from "@/components/order/items";
import { LinePrice } from "./line-price";
import s from "./strips.module.css";

/** Every food is a torn strip of its photo with its giant name. What it all costs stands on the last sheet. */
export function Strips({ items, sum }: { items: Item[]; sum: React.ReactNode }) {
  const { t } = useLang();
  const copy = useTranslations("shop");
  return (
    <div className={s.strips}>
      <div className={s.title}><Ink className={s.pink} eager /><h1>{copy("basket")}</h1></div>
      <ul>
        {items.map(({ line, product }, at) => (
          <li key={line.slug}>
            <Laid seed={at * 7 + 13} lean={at % 2 === 0 ? 1 : -1}>
              <div className={s.strip} data-pale={isPale(product) || undefined}>
                <FoodPicture product={product} frame={{ phone: [100, 48], wide: [100, 20] }} eager={at < 3} />
                <h2>{product.category ? <Link href={`/products/${line.slug}`}>{t(product.name)}</Link> : t(product.name)}</h2>
                <div className={s.side}><LinePrice line={line} soldOut={product.soldOut} /><Stepper product={product} /></div>
              </div>
            </Laid>
          </li>
        ))}
      </ul>
      <Laid seed={5} lean={items.length % 2 === 0 ? 1 : -1}>
        <div className={s.last} data-ground="pink"><Ink className={s.pink} />{sum}</div>
      </Laid>
    </div>
  );
}
