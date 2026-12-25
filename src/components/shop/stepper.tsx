"use client";

import { useTranslations } from "next-intl";
import { Minus, Plus } from "lucide-react";
import { useRef } from "react";
import type { Product } from "@/lib/shop/catalog";
import { useLang } from "@/lib/shop/use-lang";
import { useOrder } from "./use-order";
import s from "./stepper.module.css";

/** A round plus. Once something is in the order it opens into minus, amount, plus. */
export function Stepper({ product }: { product: Product }) {
  const { t, number } = useLang();
  const copy = useTranslations("shop");
  const { quantityOf, setQuantity } = useOrder();
  const more = useRef<HTMLButtonElement>(null);
  const quantity = quantityOf(product.slug), name = t(product.name), open = quantity > 0;

  const takeOne = () => {
    // The minus button is about to go away, so the keyboard moves to the plus.
    if (quantity === 1) more.current?.focus();
    setQuantity(product.slug, quantity - 1);
  };

  return (
    <div className={s.stepper} data-open={open || undefined} role="group" aria-label={name}>
      {open && (
        <>
          <button type="button" onClick={takeOne} aria-label={`${copy("less")}: ${name}`}><Minus size={20} aria-hidden /></button>
          <output>{number(quantity)}</output>
        </>
      )}
      <button key="more" ref={more} type="button" onClick={() => setQuantity(product.slug, quantity + 1)} aria-label={`${open ? copy("more") : copy("addToBasket")}: ${name}`}>
        <Plus size={22} aria-hidden />
      </button>
    </div>
  );
}
