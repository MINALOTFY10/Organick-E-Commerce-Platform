import type { CSSProperties } from "react";
import { randomFrom } from "@/components/paper/torn";

/** Pixels from 0 to `most`, the same ones for the same seed. The first numbers of small seeds are too much alike, so we make the seed big. */
function pixelsFrom(seed: number) {
  const random = randomFrom(seed * 7919);
  return (most: number, more = 0) => ((random() + 0.5) * most + more).toFixed(1);
}

/** A printing block that was cut by hand: every side is one or two straight cuts, and no side is quite level. `inset` is how far inside the box it is. */
function block(seed: number, inset = 0): string[] {
  const px = pixelsFrom(seed);
  const corner = () => px(5, inset), middle = () => px(3, inset + 1), place = () => px(30, 35);
  return [
    `${corner()}px ${corner()}px`, `${place()}% ${middle()}px`, `calc(100% - ${corner()}px) ${corner()}px`,
    `calc(100% - ${corner()}px) calc(100% - ${corner()}px)`, `${place()}% calc(100% - ${middle()}px)`, `${corner()}px calc(100% - ${corner()}px)`,
  ];
}

/** The outside of a block and then its inside, so that only the rim is left. */
function rim(seed: number, wide: number): string {
  const outside = block(seed), inside = block(seed, wide);
  return `evenodd, ${[...outside, outside[0], ...inside, inside[0]].join(", ")}`;
}

/** A line to write on. A broad pen drew it: the ends are slanted and it is never quite even. */
function rule(seed: number): string {
  const px = pixelsFrom(seed);
  return `7px 0, 30% ${px(1.6)}px, 65% ${px(1.6)}px, 100% 0, calc(100% - 7px) 100%, 70% calc(100% - ${px(1.6)}px), 25% calc(100% - ${px(1.6)}px), 0 100%`;
}

/** The hand-cut edges of one piece. Another name gives other edges, and the same name always gives the same. */
export function cut(name: string): CSSProperties {
  const seed = [...name].reduce((sum, letter) => (sum * 31 + letter.codePointAt(0)!) % 997, 7) + 1;
  return { "--block": block(seed).join(", "), "--rim": rim(seed, 4), "--rule": rule(seed) } as CSSProperties;
}
