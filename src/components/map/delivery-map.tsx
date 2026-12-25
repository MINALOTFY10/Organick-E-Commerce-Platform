"use client";

import { useTranslations } from "next-intl";
import { useRef } from "react";
import { useLang } from "@/lib/shop/use-lang";
import { Ink } from "@/components/paper/ink";
import { SEAM, tornTop } from "@/components/paper/torn";
import { useOrder } from "@/components/shop/use-order";
import { Answer } from "./answer";
import { AreaPicker } from "./area-picker";
import { CityInk } from "./city-ink";
import s from "./delivery-map.module.css";
import { RollingOrange } from "./rolling-orange";
import { useRoll } from "./use-roll";

const EDGES = { "--sheet": tornTop(-SEAM.lean, 31), "--ink": tornTop(-SEAM.lean, 47, SEAM.rim) } as React.CSSProperties;
const CREDIT = { en: "Map data from OpenStreetMap", ar: "بيانات الخريطة من OpenStreetMap" };

/** A folded map over the whole page. Choose an area, and half an orange rolls along the real road to your door. */
export function DeliveryMap() {
  const { t } = useLang();
  const copy = useTranslations("shop");
  const { area } = useOrder();
  const map = useRef<HTMLElement>(null);
  const roll = useRoll(area, map);
  return (
    <section id="map" ref={map} className={s.map} aria-label={copy("deliverTo")} style={EDGES}>
      <div className={s.sheet}>
        <div className={s.view}><CityInk roll={roll} /><i className={s.fade} /></div>
        <Ink className={s.grain} />
        <div className={s.folds} />
        <div className={`${s.view} ${s.over}`}><RollingOrange roll={roll} /></div>
        <Answer />
      </div>
      <div className={s.table}>
        <div className={s.lift}><div className={s.white}><Ink className={s.pink} /></div></div>
        <AreaPicker />
        <a className={s.credit} href="https://www.openstreetmap.org/copyright">© {t(CREDIT)}</a>
      </div>
    </section>
  );
}
