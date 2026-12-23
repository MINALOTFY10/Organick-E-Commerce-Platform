/** What the admin chose for the home page. */

import { DEFAULT_KITCHEN_DESIGN, isKitchenDesign, type KitchenDesign } from "@/app/designs/home/_kitchen/designs";
import { DEFAULT_MAKERS_DESIGN, isMakersDesign, type MakersDesign } from "@/app/designs/home/_makers/designs";
import { DEFAULT_ORANGES_DESIGN, isOrangesDesign, type OrangesDesign } from "@/app/designs/home/_oranges/designs";
import { apiGet } from "./client";

export interface HomeDesigns {
  makers: MakersDesign;
  oranges: OrangesDesign;
  kitchen: KitchenDesign;
}

const DEFAULTS: HomeDesigns = { makers: DEFAULT_MAKERS_DESIGN, oranges: DEFAULT_ORANGES_DESIGN, kitchen: DEFAULT_KITCHEN_DESIGN };

const REVALIDATE_SECONDS = 300;
// The API sleeps when nobody uses it and needs up to a minute to wake up. The home page does not wait for that.
const PATIENCE_MS = 2_000;

/** Never fails: when the API does not answer in time, visitors get the default designs. */
export async function getHomeDesigns(): Promise<HomeDesigns> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const tooSlow = new Promise<HomeDesigns>((resolve) => {
    timer = setTimeout(resolve, PATIENCE_MS, DEFAULTS);
  });
  // An API that is older or newer than the website may miss a design, or send one we do not have.
  const chosen = apiGet("/api/v{version}/home-settings", { revalidate: REVALIDATE_SECONDS })
    .then(({ makersDesign, orangesDesign, kitchenDesign }) => ({
      makers: isMakersDesign(makersDesign) ? makersDesign : DEFAULTS.makers,
      oranges: isOrangesDesign(orangesDesign) ? orangesDesign : DEFAULTS.oranges,
      kitchen: isKitchenDesign(kitchenDesign) ? kitchenDesign : DEFAULTS.kitchen,
    }))
    .catch(() => DEFAULTS);

  return Promise.race([chosen, tooSlow]).finally(() => clearTimeout(timer));
}
