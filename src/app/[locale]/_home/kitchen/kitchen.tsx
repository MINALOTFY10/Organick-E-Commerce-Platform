"use client";

import type { KitchenDesign } from "./designs";
import { List } from "./list";
import { Sheets } from "./sheets";
import { Words } from "./words";

const SECTIONS: Record<KitchenDesign, typeof Words> = { Words, List, Sheets };

/** The groceries, in the design the admin chose. */
export function Kitchen({ design }: { design: KitchenDesign }) {
  const Section = SECTIONS[design];
  return <Section />;
}
