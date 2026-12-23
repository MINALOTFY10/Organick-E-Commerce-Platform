import { Minus, Plus } from "lucide-react";
import { useRef } from "react";
import type { Product } from "../../_shared/catalog";
import { useShop } from "../../_shared/shop-provider";
import { useOrder } from "../_parts/order-provider";
import s from "./price-star.module.css";

/** The price sticker. Press it to take one. Then it shows how many you have. */
export function PriceStar({ product }: { product: Product }) {
  const { t, copy, price, number } = useShop();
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
      {taken && <button type="button" className={s.less} onClick={takeOneOut} aria-label={`${copy.less}: ${name}`}><Minus size={20} aria-hidden /></button>}
      <button ref={star} type="button" className={s.star} data-taken={taken || undefined} onClick={() => setQuantity(product.slug, quantity + 1)} aria-label={`${taken ? copy.more : copy.addToBasket}: ${name}, ${price(product.price)}`}>
        {taken ? <b>{number(quantity)}</b> : <Plus aria-hidden />}
        <span>{price(product.price)}</span>
      </button>
    </div>
  );
}
