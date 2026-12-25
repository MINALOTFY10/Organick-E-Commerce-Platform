"use client";

import { MapPin } from "lucide-react";
import { LangButton } from "../../_shared/controls";
import { useShop } from "../../_shared/shop-provider";
import { Ink } from "../_paper/ink";
import { tornStrip } from "../_paper/torn";
import { useOrder } from "./order-provider";
import s from "./top-bar.module.css";

const EDGES = { "--sheet": tornStrip(0.3, 29), "--ink": tornStrip(0.3, 47, 0.45) } as React.CSSProperties;

export function TopBar() {
  const { t, copy, number } = useShop();
  const { area } = useOrder();
  return (
    <header className={s.bar}>
      <div className={s.sheet} style={EDGES} aria-hidden>
        <div className={s.lift}><div className={s.white} /></div>
        <Ink className={s.paper} eager />
      </div>
      <p className={s.logo}>{copy.brand}</p>
      <a href="#map" className={s.area} aria-label={`${copy.deliverTo}: ${t(area.name)}`}>
        <MapPin size={20} aria-hidden /> <span>{t(area.name)}</span> <small>{number(area.minutes)} {copy.minutes}</small>
      </a>
      <LangButton className={s.lang} />
    </header>
  );
}
