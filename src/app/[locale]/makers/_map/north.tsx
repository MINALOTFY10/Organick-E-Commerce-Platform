import { STORIES } from "../../_home/makers/stories";
import type { MakerId } from "@/lib/shop/makers";
import { CAIRO, CANALS, LAKES, LAND, NILE, SPOTS, WIDTH, type Spot } from "./north-egypt";
import s from "./drawing.module.css";

/** The roads of this part of the map. The chosen one draws itself, from the maker to the shop. */
export function Roads({ on, chosen }: { on: Spot["on"]; chosen: MakerId }) {
  const here = STORIES.map(({ maker }) => maker).filter((maker) => SPOTS[maker].on === on);
  return (
    <>
      {here.map((maker) => <path key={maker} d={SPOTS[maker].road} className={s.road} />)}
      {here.includes(chosen) && <path key={`${chosen} now`} d={SPOTS[chosen].road} pathLength={1} className={s.way} data-chosen />}
    </>
  );
}

/** The sea is the sheet below. The land is torn paper on it, and the water in the land is where the sheet below shows. */
export const North = ({ chosen }: { chosen: MakerId }) => (
  <svg viewBox={`0 0 ${WIDTH} 400`} className={s.north} aria-hidden>
    <path d={LAND} className={s.land} />
    <path d={CANALS} className={s.canals} />
    <path d={NILE} className={s.bank} />
    <path d={LAKES} className={s.lakes} />
    <path d={NILE} className={s.nile} />
    <Roads on="north" chosen={chosen} />
    <circle cx={CAIRO.x} cy={CAIRO.y} r="5" className={s.city} />
  </svg>
);
