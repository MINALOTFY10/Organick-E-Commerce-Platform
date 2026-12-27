/**
 * The basket for the new shop: one address for visitors and for signed-in customers.
 * It is not a server action, because an action that writes a cookie draws the whole page again.
 */

import type { Line } from "@/components/shop/basket";
import { ApiError } from "@/lib/api/client";
import { getShopProducts, text } from "@/lib/api/shop-data";
import { getCart, setCartQuantity } from "@/lib/cart/cart";
import { toDollars } from "@/lib/constants/currency";

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const MOST = 99;

const getLines = async (): Promise<Line[]> =>
  (await getCart()).items.map(({ slug, name, nameAr, quantity, unitPrice, isAvailable }) => ({ slug, name: text(name, nameAr), quantity, price: toDollars(unitPrice), available: isAvailable }));

/** What is for sale has an id in the product list. What the shop stopped selling can still be in a basket. */
async function variantOf(slug: string, quantity: number) {
  const forSale = (await getShopProducts()).find((product) => product.slug === slug)?.defaultVariantId;
  if (forSale || quantity > 0) return forSale;
  return (await getCart()).items.find((item) => item.slug === slug)?.variantId;
}

/** False when the shop does not have so many. */
async function change(slug: string, quantity: number): Promise<boolean> {
  const variant = await variantOf(slug, quantity);
  if (!variant) return quantity === 0;
  try {
    await setCartQuantity(variant, quantity);
    return true;
  } catch (error) {
    if (error instanceof ApiError && (error.status === 404 || error.status === 409)) return false;
    throw error;
  }
}

async function answerWith(work: () => Promise<Response>): Promise<Response> {
  try {
    return await work();
  } catch (error) {
    console.error("The basket did not work:", (error as Error).message);
    return new Response(null, { status: 503 });
  }
}

export const GET = () => answerWith(async () => Response.json({ lines: await getLines() }));

export async function PUT(request: Request) {
  const { slug, quantity } = (await request.json().catch(() => null)) ?? {};
  const isFine = typeof slug === "string" && SLUG.test(slug) && Number.isInteger(quantity) && quantity >= 0 && quantity <= MOST;
  if (!isFine) return new Response(null, { status: 400 });

  return answerWith(async () => {
    const done = await change(slug, quantity);
    return Response.json({ lines: await getLines() }, { status: done ? 200 : 409 });
  });
}
