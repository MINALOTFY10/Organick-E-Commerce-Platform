import { inGroups, type Shelf, type ShelfProduct } from "@/lib/shop/shelf";
import { useLang } from "@/lib/shop/use-lang";
import { Stall } from "./stall";
import s from "./stalls.module.css";

/** A street of stalls, one for each kind of food. */
export function Stalls({ shelf, products }: { shelf: Shelf; products: ShelfProduct[] }) {
  const { t } = useLang();
  return (
    <div className={s.street}>
      {inGroups(shelf, products).map(({ category: { slug, name }, products: items }, at) => <Stall key={slug} id={`kind-${slug}`} title={t(name)} products={items} seed={at * 13 + 19} />)}
    </div>
  );
}
