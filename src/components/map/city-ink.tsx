"use client";

import { useTranslations } from "next-intl";
import { useLang } from "@/lib/shop/use-lang";
import { useShop } from "@/components/shop/shop-provider";
import { type Area, HIGHWAYS, NILE, SHOP, STREETS } from "./cairo";
import { HALF, isBelow, pinTo, RADIUS } from "./camera";
import s from "./city-ink.module.css";
import { namesOf } from "./names-on-map";
import type { Roll } from "./use-roll";

interface CityInkProps {
  roll: Roll;
  /** Where the orange goes. */
  chosen: Area;
  /** Without it, the map only shows an order. */
  choose?: (area: string) => void;
}

/** The city in ink: the Nile, the roads and the names. The line of the road grows behind the orange. */
export function CityInk({ roll: { area, camera, gone, arrived }, chosen, choose }: CityInkProps) {
  const { t, lang } = useLang();
  const copy = useTranslations("shop");
  const { areas } = useShop();
  return (
    <svg viewBox={`${-HALF.x} ${-HALF.y} ${2 * HALF.x} ${2 * HALF.y}`} className={s.drawing} aria-hidden>
      <g transform={`scale(${camera.zoom}) translate(${-camera.x} ${-camera.y})`}>
        <path d={NILE} className={s.nile} />
        <path d={STREETS} className={s.streets} />
        <path d={HIGHWAYS} className={s.highways} />
        <path d={area.route} pathLength={1} className={s.route} strokeDashoffset={1 - gone} style={{ strokeWidth: 2.4 / camera.zoom }} />
        {namesOf(chosen, areas, lang).map(({ area: other, below }) => (
          <g key={other.id} style={pinTo(other, camera)} className={s.other} onClick={choose && (() => choose(other.id))} data-choose={choose && true}><circle r="1.1" /><text y={below ? 5.6 : -2.4}>{t(other.name)}</text></g>
        ))}
        <g style={pinTo(SHOP, camera)} className={s.shop}><circle r="2.6" /><text y={isBelow(area) ? -5 : 8.4}>{copy("brand")}</text></g>
        <g style={pinTo(area, camera)} className={s.goal} data-arrived={arrived || undefined}><text y={isBelow(area) ? RADIUS + 6.5 : -RADIUS - 2.5}>{t(area.name)}</text></g>
      </g>
    </svg>
  );
}
