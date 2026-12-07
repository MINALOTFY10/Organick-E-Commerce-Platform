"use server";

import { revalidatePath } from "next/cache";
import { withAdmin } from "@/lib/action-auth";
import { actionFailure } from "@/lib/api/action-failure";
import { authedSend } from "@/lib/session/authed-send";
import { requireAdmin } from "@/lib/auth-utils";
import { tryCatch } from "@/lib/action-utils";
import * as db from "@/lib/data/review";
import type { ActionResult } from "@/types/action-result";
import type { ReviewStatus } from "@/types/review";

/** The API validates the rating and the comment, and holds the review for moderation. */
export async function submitProductReview(payload: {
  productId: string;
  productSlug: string;
  rating: number;
  comment: string;
}): Promise<ActionResult> {
  try {
    await authedSend("PUT", "/api/v{version}/products/{productId}/reviews/mine", {
      params: { productId: payload.productId },
      body: { rating: payload.rating, comment: payload.comment.trim() },
    });
    revalidatePath(`/products/${payload.productSlug}`);
    return { success: true, message: "Review submitted and sent for moderation." };
  } catch (error) {
    return actionFailure(error);
  }
}

export async function deleteProductReview(payload: { productId: string; productSlug: string }): Promise<ActionResult> {
  try {
    await authedSend("DELETE", "/api/v{version}/products/{productId}/reviews/mine", {
      params: { productId: payload.productId },
    });
    revalidatePath(`/products/${payload.productSlug}`);
    return { success: true, message: "Review deleted." };
  } catch (error) {
    return actionFailure(error);
  }
}

export async function getReviewModerationQueue() {
  await requireAdmin();
  return db.findReviewModerationQueue();
}

export async function getReviewModerationStats() {
  await requireAdmin();
  return db.countReviewStats();
}

export const moderateProductReview = withAdmin(
  async (
    _session,
    payload: { reviewId: string; status: Exclude<ReviewStatus, "PENDING"> },
  ): Promise<ActionResult> =>
    tryCatch(async () => {
      if (!payload.reviewId?.trim()) throw new Error("Review id is required.");
      if (payload.status !== "APPROVED" && payload.status !== "REJECTED") {
        throw new Error("Invalid moderation status.");
      }

      const updated = await db.updateReviewStatus(payload.reviewId, payload.status);

      revalidatePath("/admin/reviews");
      revalidatePath(`/products/${updated.productId}`);

      return payload.status === "APPROVED" ? "Review approved." : "Review rejected.";
    }, "Failed to moderate review."),
);