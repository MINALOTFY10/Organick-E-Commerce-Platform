/**
 * Makes cairo.ts, the drawing behind the delivery map. Run it again only to add areas:
 *   node src/app/designs/home/_map/build-map.mjs
 * Data: OpenStreetMap contributors, ODbL (https://www.openstreetmap.org/copyright), read through the Overpass API.
 */
import { existsSync, readFileSync, writeFileSync } from "node:fs";

const SCALE = 1604;
const [WEST, NORTH] = [30.86, 30.24];
const SQUEEZE = Math.cos((30.04 * Math.PI) / 180);
const KM = SCALE / 111.2;
const START = [30.0444, 31.2357];

/** id, English, Arabic, latitude, longitude */
const AREAS = [
  ["downtown", "Downtown", "وسط البلد", 30.0500, 31.2420], ["zamalek", "Zamalek", "الزمالك", 30.0630, 31.2196], ["dokki", "Dokki", "الدقي", 30.0389, 31.2126],
  ["mohandessin", "Mohandessin", "المهندسين", 30.0530, 31.2000], ["imbaba", "Imbaba", "إمبابة", 30.0830, 31.2110], ["garden-city", "Garden City", "جاردن سيتي", 30.0352, 31.2321],
  ["sayeda", "Sayeda Zeinab", "السيدة زينب", 30.0310, 31.2430], ["manial", "Manial", "المنيل", 30.0170, 31.2260], ["shubra", "Shubra", "شبرا", 30.0790, 31.2470],
  ["abbassia", "Abbassia", "العباسية", 30.0712, 31.2764], ["giza", "Giza", "الجيزة", 30.0090, 31.2090], ["faisal", "Faisal", "فيصل", 30.0030, 31.1750],
  ["haram", "Haram", "الهرم", 29.9930, 31.1550], ["maadi", "Maadi", "المعادي", 29.9600, 31.2600], ["mokattam", "Mokattam", "المقطم", 30.0150, 31.3000],
  ["nasr-city", "Nasr City", "مدينة نصر", 30.0521, 31.3422], ["heliopolis", "Heliopolis", "مصر الجديدة", 30.0950, 31.3290], ["ain-shams", "Ain Shams", "عين شمس", 30.1305, 31.3167],
  ["new-cairo", "New Cairo", "القاهرة الجديدة", 30.0278, 31.4757], ["rehab", "Rehab", "الرحاب", 30.0580, 31.4900], ["sheikh-zayed", "Sheikh Zayed", "الشيخ زايد", 30.0453, 30.9798],
  ["october", "6th of October", "٦ أكتوبر", 29.9723, 30.9409],
];

const WATER = `[out:json][timeout:80];relation["natural"="water"]["water"="river"](29.92,30.86,30.17,31.56);out geom(29.80,30.86,30.30,31.56);`;
const ROADS = `[out:json][timeout:80];way["highway"~"^(motorway|trunk|primary)$"](29.88,30.84,30.20,31.58);out geom(29.80,30.84,30.26,31.58);`;

async function ask(query, saved) {
  if (saved && existsSync(saved)) return JSON.parse(readFileSync(saved, "utf8")).elements;
  const answer = await fetch("https://overpass-api.de/api/interpreter", { method: "POST", body: new URLSearchParams({ data: query }), headers: { "user-agent": "generic-map-sketch/1.0" } });
  if (!answer.ok) throw new Error(`Overpass answered ${answer.status}`);
  return (await answer.json()).elements;
}

const toXY = (lat, lon) => [(lon - WEST) * SQUEEZE * SCALE, (NORTH - lat) * SCALE];
const gap = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const lengthOf = (line) => line.slice(1).reduce((sum, point, at) => sum + gap(point, line[at]), 0);
const keyOf = (point) => `${point[0].toFixed(3)},${point[1].toFixed(3)}`;
const draw = (line, close) => `M${line.map((point) => point.map((value) => Number(value.toFixed(1))).join(" ")).join("L")}${close ? "Z" : ""}`;

/** The edge of the asked box cuts lines, and leaves empty points where it did. */
function pieces(geometry) {
  const lines = [[]];
  for (const point of geometry) {
    if (point) lines.at(-1).push(toXY(point.lat, point.lon));
    else lines.push([]);
  }
  return lines.filter((line) => line.length > 1);
}

/** Joins lines that share an end. */
function join(lines) {
  const left = [...lines], done = [];
  while (left.length) {
    let line = left.pop();
    for (let at = 0; at < left.length; at++) {
      const other = left[at];
      const [head, tail] = [keyOf(line[0]), keyOf(line.at(-1))];
      if (keyOf(other[0]) === tail) line = [...line, ...other.slice(1)];
      else if (keyOf(other.at(-1)) === tail) line = [...line, ...other.toReversed().slice(1)];
      else if (keyOf(other.at(-1)) === head) line = [...other, ...line.slice(1)];
      else if (keyOf(other[0]) === head) line = [...other.toReversed(), ...line.slice(1)];
      else continue;
      left.splice(at, 1);
      at = -1;
    }
    done.push(line);
  }
  return done;
}

/** Ramer-Douglas-Peucker: drops points that the eye would not miss. */
function simplify(line, limit) {
  if (line.length < 3) return line;
  const [a, b] = [line[0], line.at(-1)];
  const span = gap(a, b);
  let far = 0, at = 0;
  line.forEach((point, index) => {
    const off = span ? Math.abs((b[1] - a[1]) * (point[0] - a[0]) - (b[0] - a[0]) * (point[1] - a[1])) / span : gap(point, a);
    if (off > far) [far, at] = [off, index];
  });
  return far > limit ? [...simplify(line.slice(0, at + 1), limit).slice(0, -1), ...simplify(line.slice(at), limit)] : [a, b];
}

/** Fills docks and small bays: in a drawing of a whole city they look like mistakes. */
function withoutNotches(line, width = 1.6, around = 6) {
  const kept = [];
  for (let at = 0; at < line.length; at++) {
    kept.push(line[at]);
    for (let next = Math.min(at + 9, line.length - 1); next > at + 1; next--) {
      const straight = gap(line[at], line[next]), along = lengthOf(line.slice(at, next + 1));
      if (straight < width && along < around && along > straight * 1.5) { at = next - 1; break; }
    }
  }
  return kept;
}

/** Big roads are mapped once for each direction. One line is enough for a drawing. */
function withoutTwins(lines) {
  const taken = new Set(), kept = [];
  const cell = (point, dx = 0, dy = 0) => `${Math.round(point[0]) + dx},${Math.round(point[1]) + dy}`;
  for (const line of lines.toSorted((a, b) => lengthOf(b) - lengthOf(a))) {
    if (lengthOf(line) < 4) continue;
    const steps = line.slice(1).flatMap((point, at) => {
      const count = Math.ceil(gap(point, line[at]));
      return Array.from({ length: count }, (_, step) => [0, 1].map((axis) => line[at][axis] + ((point[axis] - line[at][axis]) * step) / count));
    });
    if (steps.filter((point) => taken.has(cell(point))).length > steps.length * 0.6) continue;
    for (const point of steps) for (const dx of [-1, 0, 1]) for (const dy of [-1, 0, 1]) taken.add(cell(point, dx, dy));
    kept.push(line);
  }
  return kept;
}

/** Dijkstra along the main roads. Faster roads count as shorter. */
function router(ways) {
  const links = new Map(), points = new Map();
  const PACE = { motorway: 0.6, trunk: 0.75, primary: 1 };
  for (const way of ways) for (const line of pieces(way.geometry)) line.forEach((point, at) => {
    points.set(keyOf(point), point);
    if (at === 0) return;
    const [a, b, cost] = [keyOf(line[at - 1]), keyOf(point), gap(point, line[at - 1]) * PACE[way.tags.highway]];
    for (const [from, to] of [[a, b], [b, a]]) links.set(from, [...(links.get(from) ?? []), [to, cost]]);
  });
  const nearest = (goal) => [...points].reduce((best, item) => (gap(item[1], goal) < gap(best[1], goal) ? item : best))[0];
  const start = toXY(...START), first = nearest(start), cost = new Map([[first, 0]]), before = new Map();
  const buckets = [[first]];
  for (let at = 0; at < buckets.length; at++) for (const node of buckets[at] ?? []) {
    if (Math.floor(cost.get(node) * 4) < at) continue;
    for (const [to, price] of links.get(node) ?? []) {
      const total = cost.get(node) + price;
      if (total < (cost.get(to) ?? Infinity)) { cost.set(to, total); before.set(to, node); (buckets[Math.floor(total * 4)] ??= []).push(to); }
    }
  }
  return (goal) => {
    const line = [goal];
    // The closest road is not always the best one: a bridge can be near and still mean a long way round.
    const worth = (key) => cost.get(key) + gap(points.get(key), goal) * 4;
    let node = [...cost.keys()].reduce((best, key) => (worth(key) < worth(best) ? key : best));
    while (node) { line.push(points.get(node)); node = before.get(node); }
    return [...line, start].toReversed();
  };
}

const [saved] = process.argv.slice(2);
const [water, roads] = await Promise.all([ask(WATER, saved && `${saved}/water.json`), ask(ROADS, saved && `${saved}/roads.json`)]);

const banks = join(water[0].members.filter((part) => part.geometry).flatMap((part) => pieces(part.geometry))).filter((line) => lengthOf(line) > 14);
const byClass = (name) => withoutTwins(join(roads.filter((way) => way.tags.highway === name).flatMap((way) => pieces(way.geometry)))).map((line) => draw(simplify(line, 0.35))).join("");
const routeTo = router(roads);

const areas = AREAS.map(([id, en, ar, lat, lon]) => {
  const goal = toXY(lat, lon), route = routeTo(goal), km = lengthOf(route) / KM;
  return { id, name: { en, ar }, x: Math.round(goal[0] * 10) / 10, y: Math.round(goal[1] * 10) / 10, minutes: Math.round((22 + km * 1.3) / 5) * 5, route: draw(simplify(route, 0.2)) };
});

writeFileSync(new URL("cairo.ts", import.meta.url), `/** Made by build-map.mjs. Do not edit by hand. Map data: OpenStreetMap contributors, ODbL. Minutes are estimates from road length. */

import type { Text } from "../../_shared/lang";

export interface Area { id: string; name: Text; x: number; y: number; minutes: number; route: string }

export const SHOP = ${JSON.stringify(Object.fromEntries(toXY(...START).map((value, at) => ["xy"[at], Math.round(value * 10) / 10])))};
export const NILE = ${JSON.stringify(banks.map((line) => draw(withoutNotches(simplify(line, 0.25)), true)).join(""))};
export const HIGHWAYS = ${JSON.stringify(byClass("motorway") + byClass("trunk"))};
export const STREETS = ${JSON.stringify(byClass("primary"))};
export const AREAS: Area[] = ${JSON.stringify(areas, null, 1)};
`);
console.log(areas.map((area) => `${area.id} ${area.minutes}`).join(", "));
