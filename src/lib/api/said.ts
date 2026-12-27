import { NOTHING_SAID, type Said } from "@/lib/shop/said";
import { apiGet } from "./client";
import { inTime } from "./in-time";

/** So many stand on the page, the newest first. */
const MOST = 6;

async function read(productId: string): Promise<Said> {
  const params = { productId };
  const [{ items }, { averageRating, reviewCount }] = await Promise.all([
    apiGet("/api/v{version}/products/{productId}/reviews", { params, query: { pageSize: MOST } }),
    apiGet("/api/v{version}/products/{productId}/reviews/summary", { params }),
  ]);
  return {
    average: Number(averageRating), count: Number(reviewCount),
    reviews: items.map(({ id, authorName, rating, comment, createdAt }) => ({ id, name: authorName, rating: Number(rating), comment, at: createdAt })),
  };
}

/** Never keeps a visitor waiting: food can be bought without it. */
export const getSaid = (productId?: string): Promise<Said> => (productId ? inTime(read(productId), NOTHING_SAID) : Promise.resolve(NOTHING_SAID));
