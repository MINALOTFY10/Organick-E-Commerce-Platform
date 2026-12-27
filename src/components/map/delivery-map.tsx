"use client";

import { useTranslations } from "next-intl";
import { useRef } from "react";
import { useLang } from "@/lib/shop/use-lang";
import { Ink } from "@/components/paper/ink";
import { SEAM, tornTop } from "@/components/paper/torn";
import { useShop } from "@/components/shop/shop-provider";
import { useOrder } from "@/components/shop/use-order";
import { Answer } from "./answer";
import { AreaPicker } from "./area-picker";
import type { Area } from "./cairo";
import { CityInk } from "./city-ink";
import s from "./delivery-map.module.css";
import { RollingOrange } from "./rolling-orange";
import { useRoll } from "./use-roll";

const EDGES = { "--sheet": tornTop(-SEAM.lean, 31), "--ink": tornTop(-SEAM.lean, 47, SEAM.rim) } as React.CSSProperties;
const CREDIT = { en: "Map data from OpenStreetMap", ar: "بيانات الخريطة من OpenStreetMap" };

interface DeliveryMapProps {
  /** Where an order goes. Without it, the visitor chooses. */
  to?: Area;
  /** The food has left the shop, so it does not matter any more if the shop is closed. */
  left?: boolean;
  /** Stands on the pink sheet, in the place of the choice. */
  children?: React.ReactNode;
}

/** A folded map over the whole page. Half an orange rolls along the real road to the area. */
export function DeliveryMap({ to, left, children }: DeliveryMapProps) {
  const { t } = useLang();
  const copy = useTranslations("shop");
  const order = useOrder(), area = to ?? order.area;
  const { open, hours } = useShop(), opens = open || left ? undefined : hours.opens;
  const map = useRef<HTMLElement>(null);
  const roll = useRoll(area, map);
  return (
    <section id="map" ref={map} className={s.map} aria-label={copy("deliverTo")} style={EDGES}>
      <div className={s.sheet}>
        <div className={s.view}><CityInk roll={roll} chosen={area} choose={to ? undefined : order.setArea} /><i className={s.fade} /></div>
        <Ink className={s.grain} />
        <div className={s.folds} />
        <div className={`${s.view} ${s.over}`}><RollingOrange roll={roll} opens={opens} /></div>
        <Answer area={area} opens={opens} />
      </div>
      <div className={s.table}>
        <div className={s.lift}><div className={s.white}><Ink className={s.pink} /></div></div>
        {children ?? <AreaPicker />}
        <a className={s.credit} href="https://www.openstreetmap.org/copyright">© {t(CREDIT)}</a>
      </div>
    </section>
  );
}
