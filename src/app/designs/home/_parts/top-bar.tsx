"use client";

import { MapPin } from "lucide-react";
import { LangButton } from "../../_shared/controls";
import { useShop } from "../../_shared/shop-provider";
import { Ink } from "../_paper/ink";
import { useOrder } from "./order-provider";
import s from "./top-bar.module.css";

export function TopBar() {
  const { t, copy, number } = useShop();
  const { area } = useOrder();
  return (
    <header className={s.bar}>
      <Ink className={s.paper} eager />
      <p className={s.logo}>{copy.brand}</p>
      <a href="#map" className={s.area} aria-label={`${copy.deliverTo}: ${t(area.name)}`}>
        <MapPin size={20} aria-hidden /> <span>{t(area.name)}</span> <small>{number(area.minutes)} {copy.minutes}</small>
      </a>
      <LangButton className={s.lang} />
    </header>
  );
}
