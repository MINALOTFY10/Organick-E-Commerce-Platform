"use client";

import { useShop } from "../../_shared/shop-provider";
import { useOrder } from "../_parts/order-provider";
import s from "./answer.module.css";
import { wideOf } from "./wide-names";

/** "Dokki in 25 minutes", in giant letters on the map. */
export function Answer() {
  const { t, lang, number } = useShop();
  const { area } = useOrder();
  const name = t(area.name), minutes = number(area.minutes);
  return (
    <h2 aria-live="polite" className={s.answer}>
      <span className={s.name} style={{ "--letters": wideOf(area.id, name, lang) } as React.CSSProperties}>{name}</span>{" "}
      <span className={s.time}>{lang === "ar" ? `في ${minutes} دقيقة` : `in ${minutes} minutes`}</span>
    </h2>
  );
}
