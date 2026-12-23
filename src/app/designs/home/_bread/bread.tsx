"use client";

import { BREAD } from "../_banner/posters";
import { Clock } from "./clock";
import type { BreadDesign } from "./designs";
import { Hands } from "./hands";
import { Oven } from "./oven";

const SECTIONS: Record<BreadDesign, typeof Clock> = { Clock, Oven, Hands };

/** Bread by eight, in the design the admin chose. `afterPink` says that the section above it is pink. */
export function Bread({ design, afterPink }: { design: BreadDesign; afterPink: boolean }) {
  const Section = SECTIONS[design];
  return <Section poster={BREAD} afterPink={afterPink} />;
}
