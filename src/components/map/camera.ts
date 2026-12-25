/** Where the map looks. The drawing is a box of 124 by 84 units, and the map runs on around it. */

import { SHOP, type Area } from "./cairo";
import { roadOf, type Point } from "./road";

export interface Camera extends Point { zoom: number }

/** Half of the drawing. */
export const HALF: Point = { x: 62, y: 42 };
/** From the middle of the orange to its edge. */
export const RADIUS = 18;

/** The shop and the door must both fit in this box. It leaves room for the orange and the names. */
const ROOM: Point = { x: 82, y: 38 };
const CLOSEST = 2.5;

/** The name of the area stands on one side of the orange and the name of the shop on the other, so neither is ever between the two. */
export const isBelow = (area: Area) => area.y > SHOP.y;

/** Near areas come closer, so that the orange never lies on the shop. The whole road is in view, also where it makes a detour. */
export function cameraOf(area: Area): Camera {
  // More room on the side of the orange than on the side of the shop
  const aside: Point = { x: area.x > SHOP.x ? -3 : 3, y: isBelow(area) ? -8 : 8 };
  const { points } = roadOf(area);
  const from = (zoom: number): Camera => {
    const camera = { x: (area.x + SHOP.x) / 2 - aside.x / zoom, y: (area.y + SHOP.y) / 2 - aside.y / zoom, zoom };
    const seen = points.every(({ x, y }) => Math.abs(x - camera.x) * zoom < HALF.x - 3 && Math.abs(y - camera.y) * zoom < HALF.y - 3);
    return seen ? camera : from(zoom * 0.95);
  };
  const near = Math.min(Math.max(56 / Math.hypot(area.x - SHOP.x, area.y - SHOP.y), 1.1), CLOSEST);
  return from(Math.min(ROOM.x / Math.abs(area.x - SHOP.x), ROOM.y / Math.abs(area.y - SHOP.y), near));
}

/** Puts something on the map that keeps its size when the map comes closer. */
export const pinTo = ({ x, y }: Point, { zoom }: Camera) => ({ transform: `translate(${x}px, ${y}px) scale(${1 / zoom})` });
