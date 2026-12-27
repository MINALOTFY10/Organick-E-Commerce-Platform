/** Everything that is for sale, for the product pages (server side only). */

import { inShopOrder } from "@/lib/shop/food-photos";
import { MAKERS, type MakerId } from "@/lib/shop/makers";
import { BUILT_IN_SHELF, type Shelf, type ShelfProduct } from "@/lib/shop/shelf";
import { apiGet } from "./client";
import { inTime } from "./in-time";
import { getShopProducts, REVALIDATE_SECONDS, text } from "./shop-data";

const isMaker = (slug?: string | null): slug is MakerId => !!slug && slug in MAKERS;

async function readShelf(): Promise<Shelf> {
  const [products, categories] = await Promise.all([getShopProducts(), apiGet("/api/v{version}/Categories", { revalidate: REVALIDATE_SECONDS })]);
  const groups = categories.map(({ slug, name, nameAr }) => ({ slug, name: text(name, nameAr) }));
  const slugs = new Map(categories.map(({ id, slug }) => [id, slug]));
  return {
    categories: groups,
    products: inShopOrder(products.map((one): ShelfProduct => ({
      id: one.id, slug: one.slug, name: text(one.name, one.nameAr), about: text(one.summary, one.summaryAr),
      price: Number(one.startingPrice), was: one.compareAtPrice == null ? undefined : Number(one.compareAtPrice), soldOut: !one.isInStock,
      category: slugs.get(one.categoryId) ?? "", size: one.size ? text(one.size, one.sizeAr) : undefined,
      maker: isMaker(one.makerSlug) ? one.makerSlug : undefined, image: one.imageUrl,
    }))),
  };
}

const BUILT_IN = { ...BUILT_IN_SHELF, products: inShopOrder(BUILT_IN_SHELF.products) };

/** Never keeps a visitor waiting: when the API sleeps, this is the built-in shelf. */
export const getShelf = (): Promise<Shelf> => inTime(readShelf(), BUILT_IN);

/** One product, and what else is in its category. A product that is not built in waits for the API, because only the API can say that it does not exist. */
export async function getFromShelf(slug: string): Promise<{ product: ShelfProduct; shelf: Shelf } | null> {
  const known = (shelf: Shelf) => shelf.products.find((one) => one.slug === slug);
  const quick = await getShelf(), found = known(quick);
  if (found) return { product: found, shelf: quick };
  const shelf = await readShelf(), late = known(shelf);
  return late ? { product: late, shelf } : null;
}
