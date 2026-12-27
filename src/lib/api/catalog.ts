/** What visitors said about a product, for its admin page. */

import { apiGet } from "./client";

export async function getReviewSummary(productId: string): Promise<{ averageRating: number; totalReviews: number }> {
  const summary = await apiGet("/api/v{version}/products/{productId}/reviews/summary", {
    params: { productId },
  });
  return {
    averageRating: Number(summary.averageRating),
    totalReviews: Number(summary.reviewCount),
  };
}
