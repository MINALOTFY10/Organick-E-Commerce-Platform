"use server";

import { revalidatePath } from "next/cache";
import { isMakersDesign, type MakersDesign } from "@/app/designs/home/_makers/designs";
import { withAdmin } from "@/lib/action-auth";
import { actionFailure } from "@/lib/api/action-failure";
import { body } from "@/lib/api/body";
import { authedSend } from "@/lib/session/authed-send";
import type { ActionResult } from "@/types/action-result";

/** Changes how the makers section of the home page looks, for every visitor. */
export const chooseMakersDesign = withAdmin(async (_session, makersDesign: MakersDesign): Promise<ActionResult> => {
  if (!isMakersDesign(makersDesign)) return { success: false, message: "This design does not exist." };

  try {
    await authedSend("PUT", "/api/v{version}/home-settings", {
      body: body("UpdateHomeSettingsCommand", { makersDesign }),
    });
    // The home page keeps the choice for a few minutes, so that copy is thrown away.
    revalidatePath("/", "layout");
    return { success: true, message: "Saved. Visitors see it now." };
  } catch (error) {
    return actionFailure(error);
  }
});
