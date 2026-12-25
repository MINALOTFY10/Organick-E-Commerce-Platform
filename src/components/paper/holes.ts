/** Holes in a sheet of paper, as points for `polygon(evenodd, …)`: the hole itself, and the edge of the ink a little further out, so that a white torn rim shows. */

import { randomFrom } from "./torn";

const sheetWithHole = (points: string[]): string => ["0% 0%", "100% 0%", "100% 100%", "0% 100%", "0% 0%", ...points, points[0], "0% 0%"].join(", ");

interface Hole { x: number; y: number; width: number; height: number }

/** Where the hole is pulled further open, and how much of its size. */
const PULLS = [[0.03, 0.1], [0.13, 0.2], [0.24, 0.02], [0.36, 0.17], [0.46, 0.05], [0.61, 0.21], [0.72, 0.03], [0.88, 0.22]];
const POINTS = 110;

/** A hole ripped in the sheet, for `polygon(evenodd, …)`. Middle and size are percents of the sheet. */
export function ripped(hole: Hole, seed: number) {
  const jag = randomFrom(seed);
  const edge = Array.from({ length: POINTS }, (_, i) => {
    const at = i / POINTS, turn = at * 2 * Math.PI;
    // Every pull is a pointed tear: steep near its tip and flat between two of them.
    const pull = PULLS.reduce((sum, [where, size]) => sum + size * Math.max(0, 1 - Math.min(Math.abs(at - where), 1 - Math.abs(at - where)) * 17) ** 1.3, 0);
    return { turn, reach: 0.94 + pull + jag() * 0.045, rim: 0.35 + 1.9 * (0.5 + jag()) ** 1.6 + pull * 5 };
  });
  const side = (value: number) => Math.sign(value) * Math.abs(value) ** 0.7;
  /** A point of the edge, moved outwards. The sheet is wider than high, so percents of the height are larger. */
  const point = (i: number, out: number) => {
    const { turn, reach } = edge[i], tall = hole.width / hole.height;
    return `${(hole.x + side(Math.cos(turn)) * (hole.width / 2) * reach + Math.cos(turn) * out).toFixed(2)}% ${(hole.y + side(Math.sin(turn)) * (hole.height / 2) * reach + (Math.sin(turn) * out) / tall).toFixed(2)}%`;
  };
  const around = (rim: number) => sheetWithHole(edge.map((_, i) => point(i, edge[i].rim * rim)));
  return { sheet: around(0), ink: around(1) };
}

type Point = [left: number, top: number];

const STEPS_OF_AN_ARCH = 120, STEPS_OF_ITS_FOOT = 40;

/** An oven mouth: straight sides, a round top and a flat foot. All numbers are hundredths of the screen's width, counted from --top. */
export function tornArch({ x, y, width, height }: Hole, seed: number) {
  const random = randomFrom(seed), r = width / 2, side = height - r, length = side * 2 + Math.PI * r, unit = width / 100;
  const [a, b, c] = [random() * 9, random() * 9, random() * 9];
  const rough = Array.from({ length: STEPS_OF_AN_ARCH + 1 }, (_, i) => {
    const at = (i / STEPS_OF_AN_ARCH) * 40;
    const off = unit * (1.5 * Math.sin(at / 3.3 + a) + 0.55 * Math.sin(at / 1.1 + b) + 0.9 * random());
    return { off, rim: off + unit * (1.3 + 1.5 * Math.max(0, Math.sin(at / 2.1 + c)) + 0.9 * random()) };
  });
  // Up the left side, over the top, down the right side.
  const point = (i: number, out: number): Point => {
    const at = (i / STEPS_OF_AN_ARCH) * length;
    if (at < side) return [x - out, y + height - at];
    if (at > length - side) return [x + width + out, y + r + (at - length + side)];
    const turn = Math.PI - (at - side) / r;
    return [x + r + Math.cos(turn) * (r + out), y + r - Math.sin(turn) * (r + out)];
  };
  // Back along the foot, from right to left.
  const floor = Array.from({ length: STEPS_OF_ITS_FOOT }, (_, i) => ({ left: x + width * (1 - (i + 1) / (STEPS_OF_ITS_FOOT + 1)), off: unit * (1.2 * Math.sin(i / 3 + c) + 1.3 * random()), rim: unit * (1.1 + 0.9 * random()) }));
  const hole = (edge: Point[]) => sheetWithHole(edge.map(([left, top]) => `${left.toFixed(2)}vw calc(var(--top) + ${top.toFixed(2)}vw)`));
  return {
    sheet: hole([...rough.map(({ off }, i) => point(i, off)), ...floor.map(({ left, off }): Point => [left, y + height + off])]),
    ink: hole([...rough.map(({ rim }, i) => point(i, rim)), ...floor.map(({ left, off, rim }): Point => [left, y + height + off + rim])]),
  };
}

const STEPS_OF_A_BAND = 64;

/** A band torn out from side to side. The numbers are hundredths of the screen's width, counted from --top. */
export function tornBand(from: number, to: number, seed: number) {
  const random = randomFrom(seed);
  /** One edge. `side` is -1 for the upper edge and 1 for the lower one. */
  const edge = (base: number, side: number) => {
    const [a, b] = [random() * 9, random() * 9];
    return Array.from({ length: STEPS_OF_A_BAND + 1 }, (_, i) => {
      const off = base + 1.3 * Math.sin(i / 6 + a) + 0.7 * Math.sin(i / 1.9 + b) + 1.1 * random();
      return { left: (i / STEPS_OF_A_BAND) * 100, off, rim: off + side * (0.7 + 2.2 * (0.5 + random()) ** 1.7) };
    });
  };
  const upper = edge(from, -1), lower = edge(to, 1).reverse();
  const band = (key: "off" | "rim") => sheetWithHole([...upper, ...lower].map((point) => `${point.left.toFixed(1)}% calc(var(--top) + ${point[key].toFixed(2)}vw)`));
  return { sheet: band("off"), ink: band("rim") };
}
