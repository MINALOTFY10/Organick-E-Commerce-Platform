"use server";

import { isRight, QUESTIONS, readLetter } from "@/lib/shop/letter";
import { withAdmin } from "@/lib/action-auth";
import { actionFailure } from "@/lib/api/action-failure";
import { body } from "@/lib/api/body";
import { apiSend } from "@/lib/api/client";
import { authedSend } from "@/lib/session/authed-send";
import { clientHeaders } from "@/lib/session/client-headers";
import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import type { ActionResult } from "@/types/action-result";

// ── Public mutations ──────────────────────────────────────────────────────────

/** Sends the message of a visitor to the shop. Nobody needs an account for it. */
export async function submitContactForm(answers: FormData): Promise<ActionResult> {
  const letter = readLetter(answers);
  if (!QUESTIONS.every((question) => isRight(question, letter[question]))) {
    return { success: false, message: "Please look at your answers again.", status: 400 };
  }

  try {
    await apiSend("POST", "/api/v{version}/contact", {
      body: body("SubmitContactMessageCommand", { ...letter, phone: letter.phone || null, company: null }),
      // The API limits how many messages one visitor can send.
      headers: clientHeaders(await headers()),
    });
    return { success: true, message: "We have your message." };
  } catch (error) {
    return actionFailure(error);
  }
}

// ── Admin mutations ───────────────────────────────────────────────────────────

async function mutate(change: () => Promise<unknown>, message: string): Promise<ActionResult> {
  try {
    await change();
    revalidatePath("/admin", "layout");
    return { success: true, message };
  } catch (error) {
    return actionFailure(error);
  }
}

export const setMessageRead = withAdmin(
  async (_session, id: string, isRead: boolean): Promise<ActionResult> =>
    mutate(
      () => authedSend("PUT", "/api/v{version}/admin/messages/{id}/read", { params: { id }, body: body("SetReadRequest", { isRead }) }),
      isRead ? "Marked as read." : "Marked as unread.",
    ),
);

export const deleteContactMessage = withAdmin(
  async (_session, id: string): Promise<ActionResult> =>
    mutate(() => authedSend("DELETE", "/api/v{version}/admin/messages/{id}", { params: { id } }), "Message deleted."),
);
