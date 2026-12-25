/** The road from the shop to an area, as a line that you can walk along. */

import type { Area } from "./cairo";

export interface Point { x: number; y: number }

export interface Road {
  points: Point[];
  length: number;
  /** 0 is the shop, 1 is the door. */
  at: (part: number) => Point;
}

export function roadOf({ route }: Area): Road {
  const numbers = route.match(/-?[\d.]+/g)!.map(Number);
  const points = numbers.flatMap((x, i) => (i % 2 ? [] : [{ x, y: numbers[i + 1] }]));
  const walked = [0];
  points.slice(1).forEach((point, i) => walked.push(walked[i] + Math.hypot(point.x - points[i].x, point.y - points[i].y)));
  const length = walked.at(-1)!;
  const at = (part: number) => {
    const gone = Math.min(Math.max(part, 0), 1) * length;
    const next = Math.max(walked.findIndex((sum) => sum >= gone), 1);
    const share = (gone - walked[next - 1]) / (walked[next] - walked[next - 1] || 1);
    const [a, b] = [points[next - 1], points[next]];
    return { x: a.x + (b.x - a.x) * share, y: a.y + (b.y - a.y) * share };
  };
  return { points, length, at };
}
