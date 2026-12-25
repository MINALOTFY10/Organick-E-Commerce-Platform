/** The three looks of the kitchen section. The admin chooses one, and the API saves it by its id. */

import type { components } from "@/lib/api/schema";

export type KitchenDesign = components["schemas"]["KitchenDesign"];

export const KITCHEN_DESIGNS = ["Words", "List", "Sheets"] as const satisfies KitchenDesign[];

/** What visitors get until an admin chooses, or while the API does not answer. */
export const DEFAULT_KITCHEN_DESIGN: KitchenDesign = "Words";

export const isKitchenDesign = (value: unknown): value is KitchenDesign => KITCHEN_DESIGNS.some((design) => design === value);
