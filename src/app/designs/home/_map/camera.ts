/** Where the map looks. The view is a square of 100 units, and the map bleeds past it to fill any shape. */

import type { Area } from "./cairo";

interface Point { x: number; y: number }

export interface Camera { x: number; y: number; zoom: number }

const ROOM = 62;
const CLOSEST = 55;
/** Names further up or down than this are cut by the edge of the map or by the torn footer. */
const EDGE = 45;

/** Fits both points in view, but never so close that you lose your bearings. */
export function lookAt(from: Point, to: Point): Camera {
  const span = Math.max(Math.abs(from.x - to.x), Math.abs(from.y - to.y), CLOSEST);
  return { x: (from.x + to.x) / 2, y: (from.y + to.y) / 2, zoom: ROOM / span };
}

/** Names that fit on screen without touching. Earlier areas win; the chosen one and the shop always have room. */
export function readableAreas(areas: Area[], chosen: Area, shop: Point, { y: middle, zoom }: Camera): Area[] {
  // The chosen name is written above its star, and the shop's name below its dot.
  const kept: Point[] = [chosen, { x: chosen.x, y: chosen.y - 10 / zoom }, shop, { x: shop.x, y: shop.y + 7 / zoom }];
  return areas.filter((area) => {
    if (area.id === chosen.id || Math.abs(area.y - middle) * zoom > EDGE) return false;
    const clear = kept.every((other) => Math.abs(area.x - other.x) * zoom > 23 || Math.abs(area.y - other.y) * zoom > 9);
    if (clear) kept.push(area);
    return clear;
  });
}
