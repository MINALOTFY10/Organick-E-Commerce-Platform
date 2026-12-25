/** The three looks of orange season. The admin chooses one, and the API saves it by its id. */

import type { components } from "@/lib/api/schema";

export type OrangesDesign = components["schemas"]["OrangesDesign"];

export const ORANGES_DESIGNS = ["Sunrise", "Heap", "BigOne"] as const satisfies OrangesDesign[];

/** What visitors get until an admin chooses, or while the API does not answer. */
export const DEFAULT_ORANGES_DESIGN: OrangesDesign = "Sunrise";

export const isOrangesDesign = (value: unknown): value is OrangesDesign => ORANGES_DESIGNS.some((design) => design === value);
