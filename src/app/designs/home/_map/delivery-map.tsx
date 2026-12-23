"use client";

import { Search } from "lucide-react";
import { useState } from "react";
import { normalise } from "../../_shared/search";
import { useShop } from "../../_shared/shop-provider";
import { Ink } from "../_paper/ink";
import { scrap } from "../_paper/torn";
import { useOrder } from "../_parts/order-provider";
import { AREAS, HIGHWAYS, NILE, SHOP, STREETS } from "./cairo";
import { lookAt, readableAreas } from "./camera";
import s from "./delivery-map.module.css";

const SAY = {
  find: { en: "Find your area", ar: "دور على منطقتك" },
  none: { en: "We do not deliver there yet. Try the area next to it.", ar: "لسه مش بنوصل هناك. جرب المنطقة اللي جنبها." },
  credit: { en: "Map data from OpenStreetMap", ar: "بيانات الخريطة من OpenStreetMap" },
};

/** The same star as the price stickers, as points around 0,0. */
const STAR = Array.from({ length: 40 }, (_, i) => {
  const turn = (i / 40) * 2 * Math.PI, reach = i % 2 ? 5.5 : 6.6;
  return `${(Math.sin(turn) * reach).toFixed(2)},${(-Math.cos(turn) * reach).toFixed(2)}`;
}).join(" ");
const LABEL = { "--scrap": scrap(71) } as React.CSSProperties;

/** The city in two inks. The view moves to the chosen area and the route draws itself. */
function CityDrawing() {
  const { t, copy, number } = useShop();
  const { area, setArea } = useOrder();
  const camera = lookAt(SHOP, area);
  const { x, y, zoom } = camera;
  const pin = (point: { x: number; y: number }) => ({ transform: `translate(${point.x}px, ${point.y}px) scale(${1 / zoom})` });
  return (
    <svg viewBox="-50 -50 100 100" className={s.drawing} aria-hidden>
      <g className={s.camera} style={{ transform: `scale(${zoom}) translate(${-x}px, ${-y}px)` }}>
        <path d={NILE} className={s.nile} />
        <path d={STREETS} className={s.streets} />
        <path d={HIGHWAYS} className={s.highways} />
        <path key={area.id} d={area.route} pathLength={1} className={s.route} style={{ strokeWidth: 1.5 / zoom }} />
        {readableAreas(AREAS, area, SHOP, camera).map((other) => (
          <g key={other.id} style={pin(other)} className={s.other} onClick={() => setArea(other.id)}><circle r="1" /><text y="-2.2">{t(other.name)}</text></g>
        ))}
        <g style={pin(SHOP)} className={s.shop}><circle r="2.2" /><text y="6.6">{copy.brand}</text></g>
        <g style={pin(area)} className={s.goal}><polygon points={STAR} /><text y="2.1" className={s.minutes}>{number(area.minutes)}</text><text y="-8.2">{t(area.name)}</text></g>
      </g>
    </svg>
  );
}

export function DeliveryMap() {
  const { t, lang, number } = useShop();
  const { area, setArea } = useOrder();
  const [query, setQuery] = useState("");
  const wanted = normalise(query);
  const found = AREAS.filter(({ name }) => normalise(`${name.en} ${name.ar}`).includes(wanted));

  return (
    <section className={s.map} id="map">
      <div className={s.view}>
        <CityDrawing />
        <a href="https://www.openstreetmap.org/copyright">© {t(SAY.credit)}</a>
      </div>
      <Ink className={s.grain} />
      <div className={s.folds} />
      <div className={s.choose}>
        <h2 aria-live="polite">{lang === "ar" ? `${area.name.ar} في ${number(area.minutes)} دقيقة` : `${area.name.en} in ${area.minutes} minutes`}</h2>
        <label className={s.search}>
          <Search size={22} aria-hidden />
          <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder={t(SAY.find)} aria-label={t(SAY.find)} />
        </label>
        <div className={s.areas} style={LABEL} role="radiogroup" aria-label={t(SAY.find)}>
          {found.map((item) => (
            <label key={item.id}>
              <input type="radio" name="area" checked={item.id === area.id} onChange={() => setArea(item.id)} /><span>{t(item.name)}</span>
            </label>
          ))}
          {found.length === 0 && <p role="status">{t(SAY.none)}</p>}
        </div>
      </div>
    </section>
  );
}
