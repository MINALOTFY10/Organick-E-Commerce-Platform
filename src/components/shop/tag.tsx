import { useLang } from "@/lib/shop/use-lang";
import { isOffer, type ShelfProduct } from "@/lib/shop/shelf";
import type { Text } from "@/lib/shop/lang";
import s from "./tag.module.css";

const WAS: Text = { en: "was", ar: "بدل" };

/** The old price of an offer, on a small piece of pink paper. */
export function Was({ product }: { product: ShelfProduct }) {
  const { t, price } = useLang();
  if (!isOffer(product)) return null;
  return <small className={s.was}>{t(WAS)} <s>{price(product.was!)}</s></small>;
}
