"use client";

import { AREAS } from "../../_shared/delivery";
import { useShop } from "../../_shared/shop-provider";
import s from "./street.module.css";

/**
 * The map is a drawing, not a real map: 850 by 700 units, north at the top.
 * Roads and river run far past the edges, so the city fills a screen of any shape.
 */
const WIDTH = 850;
const HEIGHT = 700;
const SHOP = { x: 450, y: 330 };

const DOKKI = "M450 330 C400 330 330 345 255 370";
const ROUTES: Record<string, string> = {
  maadi: "M450 330 C462 380 482 430 474 490 C470 530 466 565 470 600",
  dokki: DOKKI,
  zamalek: "M450 330 C440 290 410 270 372 268",
  "nasr-city": "M450 330 C540 310 630 340 720 330",
  heliopolis: "M450 330 C520 250 640 210 760 160",
  october: `${DOKKI} C200 400 150 450 125 520`,
};

const MAIN_ROADS = [
  ...Object.values(ROUTES),
  "M540 -400 L560 -20 C570 120 600 230 620 330 C640 470 590 600 600 720 L640 1100",
  "M-500 90 L-20 210 C90 240 180 300 255 370 C300 430 330 560 320 720 L290 1100",
  "M1350 -60 L760 160 C790 230 760 280 720 330 C700 430 610 500 474 490",
  "M125 520 C40 560 -100 590 -500 610",
  "M470 600 C480 700 520 850 500 1100",
];
const SMALL_ROADS = [
  "M470 -400 L520 250", "M700 -400 L690 200", "M1350 -150 L640 210", "M1350 180 L720 330", "M720 330 L1350 560", "M620 420 L1350 780",
  "M680 400 L760 1100", "M474 490 L600 560", "M600 620 L1350 740", "M150 -400 L210 330", "M-60 -400 L120 240", "M-500 40 L330 130",
  "M-500 360 L150 440", "M255 370 L100 1100", "M125 520 L320 600", "M-500 590 L200 640", "M520 250 L620 330", "M450 330 L540 420 L520 490",
  "M-500 -110 L340 -60", "M480 -90 L1350 -250", "M-500 780 L360 800", "M440 830 L1350 900", "M250 -400 L280 130",
];
const NILE = "M440 -400 L410 -20 C400 90 372 160 372 268 C372 380 372 430 400 520 C415 580 410 650 405 720 L370 1100";

function Drawing({ route }: { route: string }) {
  return (
    <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} aria-hidden>
      <g className={s.parks}>
        <path d="M655 235 L735 225 L745 285 L670 300 Z" />
        <path d="M285 395 L335 390 L345 470 L300 480 Z" />
        <path d="M520 560 L585 575 L580 660 L530 650 Z" />
        <path d="M590 -170 L670 -185 L680 -90 L600 -80 Z" />
        <path d="M190 840 L250 850 L240 930 L175 920 Z" />
        <path d="M40 270 L130 290 L110 370 L30 350 Z" />
      </g>
      <g className={s.nile}>
        <path d={NILE} strokeWidth="44" />
        <ellipse cx="372" cy="262" rx="40" ry="100" />
      </g>
      <ellipse cx="372" cy="262" rx="19" ry="76" className={s.island} />
      <g className={s.smallRoads}>{SMALL_ROADS.map((road) => <path key={road} d={road} />)}</g>
      <g className={s.roadEdge}>{MAIN_ROADS.map((road) => <path key={road} d={road} />)}</g>
      <g className={s.road}>{MAIN_ROADS.map((road) => <path key={road} d={road} />)}</g>
      {/* The key makes the route draw itself again when the area changes. */}
      <path key={route} d={route} pathLength={1} className={s.route} />
    </svg>
  );
}

/** Tap a sign to choose where the order goes. */
export function CityMap() {
  const { area, setArea, t, lang, copy, number } = useShop();
  const place = ({ x, y }: { x: number; y: number }) => ({ left: `${(x / WIDTH) * 100}%`, top: `${(y / HEIGHT) * 100}%` });
  return (
    <div className={s.map} role="group" aria-label={copy.area}>
      <div className={s.canvas}>
        <Drawing route={ROUTES[area.id]} />
        <span className={s.shopPin} style={place(SHOP)}>{copy.brand}</span>
        {AREAS.map((item) => (
          <button
            key={item.id} type="button" className={s.sign} style={place(item)}
            aria-pressed={item.id === area.id} onClick={() => setArea(item.id)}
          >
            <span>{t(item.name)}</span>
            <small lang={lang === "ar" ? "en" : "ar"} aria-hidden>{lang === "ar" ? item.name.en : item.name.ar}</small>
            {item.id === area.id && <b>{number(item.minutes)} {copy.minutes}</b>}
          </button>
        ))}
      </div>
    </div>
  );
}
