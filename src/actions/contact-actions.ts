"use server";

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

/** Submit a contact form (no auth required). */
export async function submitContactForm(formData: FormData): Promise<ActionResult> {
  const fullName = formData.get("fullName") as string | null;
  const email = formData.get("email") as string | null;
  const company = formData.get("company") as string | null;
  const phone = formData.get("phone") as string | null;
  const message = formData.get("message") as string | null;

  // Basic validation
  const errors: Record<string, string[]> = {};

  if (!fullName || fullName.trim().length < 2) {
    errors.fullName = ["Full name is required (min 2 characters)."];
  } else if (fullName.length > 200) {
    errors.fullName = ["Full name is too long (max 200 characters)."];
  }

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = ["A valid email address is required."];
  } else if (email.length > 320) {
    errors.email = ["Email address is too long."];
  }

  if (!message || message.trim().length < 10) {
    errors.message = ["Message must be at least 10 characters."];
  } else if (message.length > 5000) {
    errors.message = ["Message is too long (max 5000 characters)."];
  }

  if (company && company.length > 200) {
    errors.company = ["Company name is too long (max 200 characters)."];
  }

  if (phone && phone.length > 30) {
    errors.phone = ["Phone number is too long (max 30 characters)."];
  }

  if (Object.keys(errors).length > 0) {
    return {
      success: false,
      message: "Please fix the highlighted errors.",
      errors,
    };
  }

  try {
    await apiSend("POST", "/api/v{version}/contact", {
      body: {
        fullName: fullName!.trim(),
        email: email!.trim(),
        company: company?.trim() || null,
        phone: phone?.trim() || null,
        message: message!.trim(),
      },
      // The API limits how many messages one visitor can send.
      headers: clientHeaders(await headers()),
    });
    return { success: true, message: "Your message has been sent successfully! We'll get back to you soon." };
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
