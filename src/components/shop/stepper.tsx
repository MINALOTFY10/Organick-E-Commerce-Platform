"use client";

import { useTranslations } from "next-intl";
import { Minus, Plus } from "lucide-react";
import { useRef } from "react";
import type { Goods } from "@/lib/shop/shop-data";
import { useLang } from "@/lib/shop/use-lang";
import { useOrder } from "./use-order";
import s from "./stepper.module.css";

/** A round plus. Once something is in the order it opens into minus, amount, plus. When the shop has no more, there is no plus. */
export function Stepper({ product }: { product: Goods }) {
  const { t, number } = useLang();
  const copy = useTranslations("shop");
  const { quantityOf, setQuantity } = useOrder();
  const group = useRef<HTMLDivElement>(null);
  const more = useRef<HTMLButtonElement>(null);
  const quantity = quantityOf(product.slug), name = t(product.name), open = quantity > 0;

  const takeOne = () => {
    // The minus button is about to go away, so the keyboard moves to the plus.
    if (quantity === 1) (more.current ?? group.current)?.focus();
    setQuantity(product.slug, quantity - 1);
  };

  return (
    <div ref={group} tabIndex={-1} className={s.stepper} data-sold-out={product.soldOut || undefined} data-open={open || undefined} role="group" aria-label={name}>
      {open && (
        <>
          <button type="button" onClick={takeOne} aria-label={`${copy("less")}: ${name}`}><Minus size={20} aria-hidden /></button>
          <output>{number(quantity)}</output>
        </>
      )}
      {product.soldOut && !open && <span>{copy("soldOut")}</span>}
      {!product.soldOut && (
        <button key="more" ref={more} type="button" onClick={() => setQuantity(product.slug, quantity + 1)} aria-label={`${open ? copy("more") : copy("addToBasket")}: ${name}`}>
          <Plus size={22} aria-hidden />
        </button>
      )}
    </div>
  );
}
