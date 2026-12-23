/** What the admin chose for the home page. */

import { DEFAULT_MAKERS_DESIGN, type MakersDesign } from "@/app/designs/home/_makers/designs";
import { apiGet } from "./client";

const REVALIDATE_SECONDS = 300;
// The API sleeps when nobody uses it and needs up to a minute to wake up. The home page does not wait for that.
const PATIENCE_MS = 2_000;

/** Never fails: when the API does not answer in time, visitors get the default design. */
export async function getMakersDesign(): Promise<MakersDesign> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const tooSlow = new Promise<MakersDesign>((resolve) => {
    timer = setTimeout(resolve, PATIENCE_MS, DEFAULT_MAKERS_DESIGN);
  });
  const chosen = apiGet("/api/v{version}/home-settings", { revalidate: REVALIDATE_SECONDS })
    .then((settings) => settings.makersDesign)
    .catch(() => DEFAULT_MAKERS_DESIGN);

  return Promise.race([chosen, tooSlow]).finally(() => clearTimeout(timer));
}
