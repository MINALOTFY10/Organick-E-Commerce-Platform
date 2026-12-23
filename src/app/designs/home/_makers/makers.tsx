"use client";

import type { MakerId } from "../../boards/_shared/makers";
import { BreakOut } from "./break-out";
import type { MakersDesign } from "./designs";
import { OpenOne } from "./open-one";
import { Street } from "./street";

const SECTIONS: Record<MakersDesign, typeof OpenOne> = { Open: OpenOne, BreakOut, Street };

/** The people behind the food, in the design the admin chose. The makers behind your wrap get a sticker. */
export function Makers({ design, mine }: { design: MakersDesign; mine: MakerId[] }) {
  const Section = SECTIONS[design];
  return <Section mine={mine} />;
}
