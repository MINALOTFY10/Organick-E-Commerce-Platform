"use client";

import type { Look } from "@/components/form/look";
import s from "./look.module.css";

/** Every piece is torn off at another place of the same long strip, and lies a little crooked. */
const edges = (seed: number) =>
  ({ "--sheet": `${-(seed * 37) % 480}px`, "--print": `${-(seed * 71 + 190) % 480}px`, "--lean": `${((seed % 5) - 2) * 0.4}deg` }) as React.CSSProperties;

export const look: Look = { s: s as unknown as Look["s"], edges };
