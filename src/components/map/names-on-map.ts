/** Which other areas get their name on the map, and on which side of their dot. */

import type { Lang } from "@/lib/shop/lang";
import { SHOP, type Area } from "./cairo";
import { cameraOf, HALF, isBelow, RADIUS } from "./camera";
import { roadOf, type Point } from "./road";

export interface NameOnMap { area: Area; below: boolean }

interface Box { left: number; right: number; top: number; bottom: number }

const LETTER = 4.3 * 0.29, BIG_LETTER = 6.6 * 0.27;
const box = ({ x, y }: Point, half: number, top: number, bottom: number): Box => ({ left: x - half, right: x + half, top: y + top, bottom: y + bottom });
const meet = (a: Box, b: Box, room = 1.5) => a.left < b.right + room && b.left < a.right + room && a.top < b.bottom + room && b.top < a.bottom + room;

/** Names that touch nothing: not the edge, not the orange, not the road, not each other. Nearer to the front of the list wins. */
export function namesOf(chosen: Area, areas: Area[], lang: Lang): NameOnMap[] {
  const { x, y, zoom } = cameraOf(chosen), road = roadOf(chosen);
  const seen = (point: Point): Point => ({ x: (point.x - x) * zoom, y: (point.y - y) * zoom });
  const orange = seen(chosen), shop = seen(SHOP), below = isBelow(chosen);
  const steps = Array.from({ length: 160 }, (_, i) => seen(road.at(i / 159)));
  const full: Box[] = [
    box(shop, 13, below ? -11 : -3, below ? 3 : 10),
    box(orange, chosen.name[lang].length * BIG_LETTER, below ? RADIUS : -RADIUS - 8, below ? RADIUS + 8 : -RADIUS),
  ];
  const fits = (name: Box) =>
    name.left > -HALF.x + 1.5 && name.right < HALF.x - 1.5 && name.top > -HALF.y + 3 && name.bottom < HALF.y - 6
    && full.every((other) => !meet(name, other))
    && Math.hypot(Math.max(name.left - orange.x, orange.x - name.right, 0), Math.max(name.top - orange.y, orange.y - name.bottom, 0)) > RADIUS + 2
    && !steps.some((step) => meet(name, box(step, 1.2, -1.2, 1.2), 0.6));

  return areas.flatMap((area) => {
    if (area.id === chosen.id) return [];
    const at = seen(area), half = area.name[lang].length * LETTER;
    for (const under of [false, true]) {
      const name = under ? box(at, half, -1.5, 6) : box(at, half, -6, 1.5);
      if (fits(name)) { full.push(name); return [{ area, below: under }]; }
    }
    return [];
  });
}
