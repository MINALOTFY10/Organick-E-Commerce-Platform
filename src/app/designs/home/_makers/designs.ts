/** The three looks of this section. The admin chooses one, and the API saves it by its id. */

import type { components } from "@/lib/api/schema";

export type MakersDesign = components["schemas"]["MakersDesign"];

export const MAKERS_DESIGNS = ["Open", "BreakOut", "Street"] as const satisfies MakersDesign[];

/** What visitors get until an admin chooses, or while the API does not answer. */
export const DEFAULT_MAKERS_DESIGN: MakersDesign = "Open";

export const isMakersDesign = (value: unknown): value is MakersDesign => MAKERS_DESIGNS.some((design) => design === value);
