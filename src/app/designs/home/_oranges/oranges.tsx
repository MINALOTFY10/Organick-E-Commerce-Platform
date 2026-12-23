"use client";

import { ORANGES } from "../_banner/posters";
import { BigOne } from "./big-one";
import type { OrangesDesign } from "./designs";
import { Heap } from "./heap";
import { Sunrise } from "./sunrise";

const SECTIONS: Record<OrangesDesign, typeof Sunrise> = { Sunrise, Heap, BigOne };

/** Orange season, in the design the admin chose. */
export function Oranges({ design }: { design: OrangesDesign }) {
  const Section = SECTIONS[design];
  return <Section poster={ORANGES} />;
}
