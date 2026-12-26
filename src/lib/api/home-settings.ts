/** What the admin chose for the home page. */

import { type BreadDesign, DEFAULT_BREAD_DESIGN, isBreadDesign } from "@/app/[locale]/_home/bread/designs";
import { DEFAULT_KITCHEN_DESIGN, isKitchenDesign, type KitchenDesign } from "@/app/[locale]/_home/kitchen/designs";
import { DEFAULT_MAKERS_DESIGN, isMakersDesign, type MakersDesign } from "@/app/[locale]/_home/makers/designs";
import { DEFAULT_ORANGES_DESIGN, isOrangesDesign, type OrangesDesign } from "@/app/[locale]/_home/oranges/designs";
import { apiGet } from "./client";
import { inTime } from "./in-time";

export interface HomeDesigns {
  makers: MakersDesign;
  oranges: OrangesDesign;
  kitchen: KitchenDesign;
  bread: BreadDesign;
}

const DEFAULTS: HomeDesigns = {
  makers: DEFAULT_MAKERS_DESIGN,
  oranges: DEFAULT_ORANGES_DESIGN,
  kitchen: DEFAULT_KITCHEN_DESIGN,
  bread: DEFAULT_BREAD_DESIGN,
};

const REVALIDATE_SECONDS = 300;

/** Never fails: when the API does not answer in time, visitors get the default designs. */
export async function getHomeDesigns(): Promise<HomeDesigns> {
  // An API that is older or newer than the website may miss a design, or send one we do not have.
  const chosen = apiGet("/api/v{version}/home-settings", { revalidate: REVALIDATE_SECONDS })
    .then(({ makersDesign, orangesDesign, kitchenDesign, breadDesign }) => ({
      makers: isMakersDesign(makersDesign) ? makersDesign : DEFAULTS.makers,
      oranges: isOrangesDesign(orangesDesign) ? orangesDesign : DEFAULTS.oranges,
      kitchen: isKitchenDesign(kitchenDesign) ? kitchenDesign : DEFAULTS.kitchen,
      bread: isBreadDesign(breadDesign) ? breadDesign : DEFAULTS.bread,
    }));
  return inTime(chosen, DEFAULTS);
}
