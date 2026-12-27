/** What the signed-in customer likes and wrote. The browser asks for it, so that the page of a product stays the same for everybody. */

import { getFavouriteIds, getMyReview } from "@/lib/account/account";
import { getAccessToken } from "@/lib/session/authed-send";
import type { Mine } from "@/lib/shop/mine";

const ID = /^[0-9a-f-]{36}$/i;
const answer = (mine: Mine) => Response.json(mine, { headers: { "cache-control": "private, no-store" } });

export async function GET(_: Request, { params }: { params: Promise<{ product: string }> }) {
  const { product } = await params;
  if (!ID.test(product)) return new Response(null, { status: 400 });
  if (!(await getAccessToken())) return answer({ signedIn: false, liked: false, review: null });
  try {
    const [liked, review] = await Promise.all([getFavouriteIds(), getMyReview(product)]);
    return answer({ signedIn: true, liked: liked.includes(product), review: review && { rating: Number(review.rating), comment: review.comment, status: review.status } });
  } catch (error) {
    console.error("Could not read what is mine:", (error as Error).message);
    return new Response(null, { status: 503 });
  }
}
