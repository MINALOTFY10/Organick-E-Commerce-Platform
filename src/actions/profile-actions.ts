"use server";

import { revalidatePath } from "next/cache";
import { actionFailure } from "@/lib/api/action-failure";
import { authedSend } from "@/lib/session/authed-send";
import type { ActionResult } from "@/types/action-result";

export async function updateNameAction(fullName: string): Promise<ActionResult> {
  try {
    await authedSend("PUT", "/api/v{version}/auth/me", { body: { fullName } });
    revalidatePath("/", "layout");
    return { success: true, message: "Name updated." };
  } catch (error) {
    return actionFailure(error);
  }
}
