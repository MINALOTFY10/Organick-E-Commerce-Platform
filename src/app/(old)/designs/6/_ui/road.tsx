"use client";

import { Bike, Flag } from "lucide-react";
import { MINIMUM_ORDER } from "../../_shared/delivery";
import { useShop } from "../../_shared/shop-provider";
import s from "./street.module.css";

/** The bike moves along the road as the basket grows towards the minimum order. */
export function Road() {
  const { copy, basket, price } = useShop();
  const progress = Math.min(basket.subtotal / MINIMUM_ORDER, 1);
  return (
    <div className={s.roadStrip}>
      <div className={s.asphalt} style={{ "--progress": progress } as React.CSSProperties} aria-hidden>
        <Bike size={34} className={s.bike} />
        <Flag size={26} className={s.flag} />
      </div>
      <p>{basket.missing > 0 ? copy.toMinimum(price(basket.missing)) : copy.reachedMinimum}</p>
    </div>
  );
}
