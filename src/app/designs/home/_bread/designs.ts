/** The three looks of bread by eight. The admin chooses one, and the API saves it by its id. */

import type { components } from "@/lib/api/schema";

export type BreadDesign = components["schemas"]["BreadDesign"];

export const BREAD_DESIGNS = ["Clock", "Oven", "Hands"] as const satisfies BreadDesign[];

/** What visitors get until an admin chooses, or while the API does not answer. */
export const DEFAULT_BREAD_DESIGN: BreadDesign = "Clock";

export const isBreadDesign = (value: unknown): value is BreadDesign => BREAD_DESIGNS.some((design) => design === value);
