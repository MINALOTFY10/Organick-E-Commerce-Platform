import { Ink } from "@/components/paper/ink";
import { Laid } from "@/components/paper/laid";
import type { Shelf, ShelfProduct } from "@/lib/shop/shelf";
import { useLang } from "@/lib/shop/use-lang";
import { PriceStar } from "../../_home/kitchen/price-star";
import { letterSize, linesOf } from "../_parts/crates";
import { FoodPicture, isPaleAtFoot, isPrint } from "../_parts/food-picture";
import { Back } from "./back";
import { Facts, TakeIt } from "./facts";
import s from "./full.module.css";

/** The food fills the screen and its name stands in it. The slip lies over its foot. */
export function Full({ product, shelf }: { product: ShelfProduct; shelf: Shelf }) {
  const { t, lang } = useLang();
  const lines = linesOf(t(product.name), 13);
  return (
    <article>
      <div className={s.scene} data-print={isPrint(product) || undefined} data-pale={isPaleAtFoot(product) || undefined} style={{ "--size": letterSize(lines, lang) } as React.CSSProperties}>
        <FoodPicture product={product} frame={{ phone: [100, 125], wide: [100, 52] }} eager />
        <h1>{lines.map((line) => <span key={line}>{line} </span>)}</h1>
        <div className={s.star}><PriceStar product={product} /></div>
      </div>
      <Laid seed={23} lean={-1}>
        <div className={s.slip} data-ground="pink">
          <Ink className={s.pink} />
          <Back product={product} shelf={shelf} />
          <p className={s.about}>{t(product.about)}</p>
          <Facts product={product} />
          <TakeIt product={product} />
        </div>
      </Laid>
    </article>
  );
}
