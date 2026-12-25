/** Someone took a bite: a hole with the marks of teeth, and the crumbs that are left in it. For `polygon(evenodd, …)`. */

import { randomFrom } from "@/components/paper/torn";

/** A round shape. Its middle and its size are percents of the photo, so a high photo needs a smaller `height`. */
interface Round { x: number; y: number; width: number; height: number }

const POINTS = 180, TEETH = 9, POINTS_OF_A_CRUMB = 9;
const WHOLE = ["0% 0%", "100% 0%", "100% 100%", "0% 100%", "0% 0%"];

const place = ({ x, y, width, height }: Round, turn: number, reach: number) =>
  `${(x + Math.cos(turn) * (width / 2) * reach).toFixed(2)}% ${(y + Math.sin(turn) * (height / 2) * reach).toFixed(2)}%`;

/** `sheet` is the white paper, and `print` is the photo on it. The photo ends a little earlier, so a white rim shows. */
export function bitten(bite: Round, seed: number, crumbs: Round[] = []) {
  const random = randomFrom(seed);
  // Teeth are not all the same size
  const deep = Array.from({ length: TEETH }, () => 0.17 + random() * 0.08);
  const edge = Array.from({ length: POINTS }, (_, i) => {
    const at = (i / POINTS) * TEETH, tooth = Math.sin((at % 1) * Math.PI) ** 0.6;
    const reach = 0.8 + deep[Math.floor(at)] * tooth + random() * 0.018;
    return { turn: (i / POINTS) * 2 * Math.PI, reach, rim: reach + 0.075 + 0.05 * (1 - tooth) + random() * 0.03 };
  });
  const pieces = crumbs.map((crumb) => Array.from({ length: POINTS_OF_A_CRUMB }, (_, i) => {
    const turn = ((i + random() * 0.7) / POINTS_OF_A_CRUMB) * 2 * Math.PI, reach = 0.9 + random() * 0.35;
    return { crumb, turn, reach, rim: reach * 0.76 };
  }));
  /** Every ring goes back to the corner of the sheet, so that one polygon can hold them all. */
  const rings = (key: "reach" | "rim") => [
    edge.map((point) => place(bite, point.turn, point[key])),
    ...pieces.map((piece) => piece.map((point) => place(point.crumb, point.turn, point[key]))),
  ].flatMap((ring) => [...ring, ring[0], WHOLE[0]]);
  return { sheet: [...WHOLE, ...rings("reach")].join(", "), print: [...WHOLE, ...rings("rim")].join(", ") };
}
