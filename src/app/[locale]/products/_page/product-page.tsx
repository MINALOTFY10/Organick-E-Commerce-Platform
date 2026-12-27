"use client";

import { Ink } from "@/components/paper/ink";
import { Laid } from "@/components/paper/laid";
import type { Shelf, ShelfProduct } from "@/lib/shop/shelf";
import { useLang } from "@/lib/shop/use-lang";
import { PriceStar } from "@/components/shop/price-star";
import { FoodPicture, isPaleAtFoot, isPrint } from "@/components/shop/food-picture";
import { Back } from "./back";
import { Facts, TakeIt } from "./facts";
import { letterSize, linesOf } from "@/components/shop/giant-name";
import { More } from "./more";
import s from "./product-page.module.css";

/** The food fills the screen and its name stands in it. The slip lies over its foot, and more food of the same kind comes after it. */
export function ProductPage({ product, shelf }: { product: ShelfProduct; shelf: Shelf }) {
  const { t, lang } = useLang();
  const lines = linesOf(t(product.name), 13);
  return (
    <>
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
      <More product={product} shelf={shelf} />
    </>
  );
}
