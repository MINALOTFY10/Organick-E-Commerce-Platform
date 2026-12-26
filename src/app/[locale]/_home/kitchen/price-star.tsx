import { useTranslations } from "next-intl";
import { Minus, Plus } from "lucide-react";
import { useRef } from "react";
import type { Goods } from "@/lib/shop/shop-data";
import { useLang } from "@/lib/shop/use-lang";
import { useOrder } from "@/components/shop/use-order";
import s from "./price-star.module.css";

/** The price sticker. Press it to take one. Then it shows how many you have. */
export function PriceStar({ product }: { product: Goods }) {
  const { t, price, number } = useLang();
  const copy = useTranslations("shop");
  const { quantityOf, setQuantity } = useOrder();
  const star = useRef<HTMLButtonElement>(null);
  const quantity = quantityOf(product.slug), name = t(product.name), taken = quantity > 0;

  const takeOneOut = () => {
    // The minus goes away with the last one, so the keyboard moves to the star.
    if (quantity === 1) star.current?.focus();
    setQuantity(product.slug, quantity - 1);
  };

  return (
    <div className={s.price} role="group" aria-label={name}>
      {taken && <button type="button" className={s.less} onClick={takeOneOut} aria-label={`${copy("less")}: ${name}`}><Minus size={20} aria-hidden /></button>}
      <button ref={star} type="button" className={s.star} data-taken={taken || undefined} disabled={product.soldOut} onClick={() => setQuantity(product.slug, quantity + 1)} aria-label={`${product.soldOut ? copy("soldOut") : taken ? copy("more") : copy("addToBasket")}: ${name}, ${price(product.price)}`}>
        {taken ? <b>{number(quantity)}</b> : product.soldOut ? <em>{copy("soldOut")}</em> : <Plus aria-hidden />}
        <span>{price(product.price)}</span>
      </button>
    </div>
  );
}
