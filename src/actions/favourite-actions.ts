"use server";

import { refresh } from "next/cache";
import { actionFailure } from "@/lib/api/action-failure";
import { authedSend, getAccessToken } from "@/lib/session/authed-send";
import type { ActionResult } from "@/types/action-result";

/**
 * Saves or removes a favourite. A visitor gets "unauthenticated" instead of a
 * redirect, which can fail silently inside a transition.
 */
export async function setFavourite(productId: string, favourited: boolean): Promise<ActionResult> {
  if (!(await getAccessToken())) return { success: false, message: "unauthenticated" };

  try {
    await authedSend(favourited ? "PUT" : "DELETE", "/api/v{version}/favourites/{productId}", {
      params: { productId },
    });
    refresh();
    return { success: true, message: favourited ? "Added to favourites." : "Removed from favourites." };
  } catch (error) {
    return actionFailure(error);
  }
}
