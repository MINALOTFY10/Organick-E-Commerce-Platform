"use server";

import { revalidatePath } from "next/cache";
import { isMakersDesign, type MakersDesign } from "@/app/designs/home/_makers/designs";
import { isOrangesDesign, type OrangesDesign } from "@/app/designs/home/_oranges/designs";
import { withAdmin } from "@/lib/action-auth";
import { actionFailure } from "@/lib/api/action-failure";
import { body } from "@/lib/api/body";
import { authedSend } from "@/lib/session/authed-send";
import type { ActionResult } from "@/types/action-result";

const UNKNOWN_DESIGN: ActionResult = { success: false, message: "This design does not exist." };

/** Sends only the section that changes. The API leaves the others as they are. */
async function save(choice: { makersDesign: MakersDesign } | { orangesDesign: OrangesDesign }): Promise<ActionResult> {
  try {
    await authedSend("PUT", "/api/v{version}/home-settings", { body: body("UpdateHomeSettingsCommand", choice) });
    // The home page keeps the choice for a few minutes, so that copy is thrown away.
    revalidatePath("/", "layout");
    return { success: true, message: "Saved. Visitors see it now." };
  } catch (error) {
    return actionFailure(error);
  }
}

/** Changes how the makers section of the home page looks, for every visitor. */
export const chooseMakersDesign = withAdmin(async (_session, makersDesign: MakersDesign) =>
  isMakersDesign(makersDesign) ? save({ makersDesign }) : UNKNOWN_DESIGN);

/** Changes how orange season on the home page looks, for every visitor. */
export const chooseOrangesDesign = withAdmin(async (_session, orangesDesign: OrangesDesign) =>
  isOrangesDesign(orangesDesign) ? save({ orangesDesign }) : UNKNOWN_DESIGN);
