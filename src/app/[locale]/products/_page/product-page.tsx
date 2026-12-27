"use client";

import { Ink } from "@/components/paper/ink";
import { Laid } from "@/components/paper/laid";
import type { Said as SaidData } from "@/lib/shop/said";
import type { Shelf, ShelfProduct } from "@/lib/shop/shelf";
import { useLang } from "@/lib/shop/use-lang";
import { PriceStar } from "@/components/shop/price-star";
import { FoodPicture, isPaleAtFoot, isPrint } from "@/components/shop/food-picture";
import { Back } from "./back";
import { Facts, TakeIt } from "./facts";
import { letterSize, linesOf } from "@/components/shop/giant-name";
import { Like } from "./like";
import { More } from "./more";
import { Said } from "./said";
import { useMine } from "./use-mine";
import s from "./product-page.module.css";

/** The food fills the screen and its name stands in it. The slip lies over its foot, and more food of the same kind comes after it. */
export function ProductPage({ product, shelf, said }: { product: ShelfProduct; shelf: Shelf; said: SaidData }) {
  const { mine, change } = useMine(product.id);
  // Food without an id is not from the API, so nobody can like it yet
  const known = product.id ? { product: { ...product, id: product.id }, change } : undefined;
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
          <div className={s.sheet} data-ground="pink">
            <Ink className={s.pink} />
            <div className={s.slip}>
              <Back product={product} shelf={shelf} />
              <p className={s.about}>{t(product.about)}</p>
              <Facts product={product} />
              <div className={s.take}><TakeIt product={product} />{known && mine && <Like {...known} mine={mine} />}</div>
            </div>
            {known && <Said {...known} said={said} mine={mine} />}
          </div>
        </Laid>
      </article>
      <More product={product} shelf={shelf} />
    </>
  );
}
