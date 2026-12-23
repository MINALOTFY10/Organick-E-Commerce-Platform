/** Draws the edges of torn paper as points for a CSS polygon. The same seed always gives the same edge. */

const STEPS = 70;

function randomFrom(seed: number) {
  let state = seed;
  return () => (state = (state * 16807) % 2147483647) / 2147483647 - 0.5;
}

/** How far the paper ends from a straight line at each step: slow waves with small rough bites. */
function roughness(seed: number, size: number, steps = STEPS): number[] {
  const random = randomFrom(seed);
  const [a, b] = [random() * 9, random() * 9];
  return Array.from({ length: steps + 1 }, (_, i) => size * (Math.sin(i / 7 + a) + 0.6 * Math.sin(i / 2.7 + b) + 0.9 * random()));
}

const line = (from: number, to: number, i: number) => from + ((to - from) * i) / STEPS;

const across = (base: string, from: number, to: number, seed: number) =>
  roughness(seed, 0.55).map((rough, i) => `${line(0, 100, i).toFixed(2)}% calc(${base} + ${(line(from, to, i) + rough).toFixed(2)}vw)`);

/** From the top to the bottom. The numbers are percents of the width. */
export const tornDown = (from: number, to: number, seed: number): string =>
  roughness(seed, 0.3).map((rough, i) => `${(line(from, to, i) + rough).toFixed(2)}% ${line(0, 100, i).toFixed(2)}%`).join(", ");

/** From side to side, around the height in --tear. The numbers are hundredths of the screen's width. */
export const tornAcross = (from: number, to: number, seed: number): string => across("var(--tear)", from, to, seed).join(", ");

/** A strip from side to side: torn along --top and along --bottom. `rim` moves both edges inwards. */
export const tornStrip = (slope: number, seed: number, rim = 0): string =>
  [...across("var(--top)", slope + rim, rim - slope, seed), ...across("var(--bottom)", slope * 0.7 - rim, -slope * 0.4 - rim, seed + 11).reverse()].join(", ");

/** A sheet that is torn along its top, around --top. The numbers are hundredths of the screen's width. */
export const tornTop = (slope: number, seed: number, rim = 0): string => `${across("var(--top)", slope + rim, rim - slope, seed).join(", ")}, 100% 100%, 0% 100%`;

/** A sheet that is torn along one side, at the start. The numbers are pixels. */
export const tornStart = (seed: number, rim = 0): string =>
  `${roughness(seed, 2.2).map((rough, i) => `${(6 + rim + rough).toFixed(1)}px ${line(0, 100, i).toFixed(2)}%`).join(", ")}, 100% 100%, 100% 0%`;

const POINTS_OF_A_POSTER = 60;

/** Points for a tear on a poster: how far along it, and how far off the straight line. Both in hundredths. */
const posterTear = (slope: number, seed: number, size: number): [number, number][] =>
  roughness(seed, size, POINTS_OF_A_POSTER).map((rough, i) => [(i / POINTS_OF_A_POSTER) * 100, slope - (2 * slope * i) / POINTS_OF_A_POSTER + rough]);

/** Paper over the bottom of a poster, from --tear (0 to 1) down. The numbers are hundredths of the poster's width. */
export const tornOver = (slope: number, seed: number, rim = 0): string =>
  `${posterTear(slope, seed, 0.9).map(([along, off]) => `${along.toFixed(1)}% calc(var(--tear) * 100cqh + ${(off + rim).toFixed(2)}cqw)`).join(", ")}, 100% 100%, 0% 100%`;

/** Paper over the left side of a poster, from --tear (0 to 1) to the edge. */
export const tornBeside = (slope: number, seed: number, rim = 0): string =>
  `${posterTear(slope, seed, 0.45).map(([along, off]) => `calc(var(--tear) * 100% + ${(off - rim).toFixed(2)}cqw) ${along.toFixed(1)}%`).join(", ")}, 0% 100%, 0% 0%`;

/** A small sheet that is torn along its bottom. The numbers are pixels. */
export const tornFoot = (seed: number): string =>
  `0% 0%, 100% 0%, ${posterTear(2, seed, 1).reverse().map(([along, off]) => `${along.toFixed(1)}% calc(100% - ${(8 + off).toFixed(1)}px)`).join(", ")}`;

const POINTS_OF_A_DISC = 150;

/** A round sheet. `rim` makes it smaller, so the white of a sheet below shows around it. */
export function tornDisc(seed: number, rim = 0): string {
  const random = randomFrom(seed);
  return Array.from({ length: POINTS_OF_A_DISC }, (_, i) => {
    const turn = (i / POINTS_OF_A_DISC) * 2 * Math.PI;
    const waves = 0.7 * Math.sin(turn * 2 + 1) + 0.45 * Math.sin(turn * 3 + 4) + 0.25 * Math.sin(turn * 7);
    const reach = 48.4 - rim + waves + random() * (rim ? 0.35 : 0.8);
    return `${(50 + Math.cos(turn) * reach).toFixed(2)}% ${(50 + Math.sin(turn) * reach).toFixed(2)}%`;
  }).join(", ");
}

interface Sheet { long: number; short: number; inset: number; rough: number }

/** A sheet that is torn on all four sides, `inset` pixels inside its box. `long` and `short` are how many points its sides have. */
function tornAround(seed: number, { long, short, inset, rough }: Sheet): string {
  const side = (at: number, steps: number) => roughness(seed * 7919 + at, rough, steps).map((off) => (inset + off).toFixed(1));
  /** Places along a side. They stay away from the corners, where the next side begins. */
  const place = (i: number, steps: number) => `clamp(${inset}px, ${((100 * i) / steps).toFixed(1)}%, 100% - ${inset}px)`;
  return [
    ...side(1, long).map((off, i) => `${place(i, long)} ${off}px`),
    ...side(2, short).map((off, i) => `calc(100% - ${off}px) ${place(i, short)}`),
    ...side(3, long).map((off, i) => `${place(long - i, long)} calc(100% - ${off}px)`),
    ...side(4, short).map((off, i) => `${off}px ${place(short - i, short)}`),
  ].join(", ");
}

/** A small piece of paper. */
export const scrap = (seed: number): string => tornAround(seed, { long: 22, short: 9, inset: 3, rough: 1.5 });

/** A big sheet. `rim` makes it smaller, so the white of a sheet below shows around it. */
export const tornSheet = (seed: number, rim = 0): string => tornAround(seed, { long: 34, short: 34, inset: 5 + rim, rough: 1.7 });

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
    const { turn, reach } = edge[(i + POINTS) % POINTS], tall = hole.width / hole.height;
    return `${(hole.x + side(Math.cos(turn)) * (hole.width / 2) * reach + Math.cos(turn) * out).toFixed(2)}% ${(hole.y + side(Math.sin(turn)) * (hole.height / 2) * reach + (Math.sin(turn) * out) / tall).toFixed(2)}%`;
  };
  const around = (rim: number) => ["0% 0%", "100% 0%", "100% 100%", "0% 100%", "0% 0%", ...edge.map((_, i) => point(i, edge[i].rim * rim)), point(0, edge[0].rim * rim), "0% 0%"].join(", ");
  return {
    sheet: around(0),
    ink: around(1),
    /** The paper that was in the hole, folded back over the edge: from one place on the edge to another, `long` percent outwards. */
    flap(from: number, to: number, long: number): string {
      const [a, b] = [Math.round(from * POINTS), Math.round(to * POINTS)], steps = b - a;
      const fold = Array.from({ length: steps + 1 }, (_, i) => point(a + i, -0.2));
      const torn = Array.from({ length: steps * 2 + 1 }, (_, i) => {
        const along = i / (steps * 2);
        return { along, out: long * Math.min(along / 0.62, (1 - along) / 0.38) ** 0.8 * (1 + jag() * 0.22) };
      });
      return [...fold, ...torn.reverse().map(({ along, out }) => point(a + Math.round(along * steps), out))].join(", ");
    },
  };
}
