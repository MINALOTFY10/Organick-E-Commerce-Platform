"use server";

import { revalidatePath } from "next/cache";
import { withAdmin } from "@/lib/action-auth";
import { actionFailure } from "@/lib/api/action-failure";
import { authedSend } from "@/lib/session/authed-send";
import type { ActionResult } from "@/types/action-result";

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

export const moderateReview = withAdmin(
  async (_session, reviewId: string, decision: "approve" | "reject"): Promise<ActionResult> => {
    try {
      await authedSend(
        "POST",
        decision === "approve" ? "/api/v{version}/admin/reviews/{id}/approve" : "/api/v{version}/admin/reviews/{id}/reject",
        { params: { id: reviewId } },
      );
      // The review and the product's rating appear in the shop.
      revalidatePath("/", "layout");
      return { success: true, message: decision === "approve" ? "Review approved." : "Review rejected." };
    } catch (error) {
      return actionFailure(error);
    }
  },
);
