import type { Line } from "@/components/shop/basket";
import type { Shelf, ShelfProduct } from "@/lib/shop/shelf";

export interface Item { line: Line; product: ShelfProduct }

/** The lines of the basket with their products. Food that the shop stopped selling only has a name. */
export const itemsOf = (lines: Line[], { products }: Pick<Shelf, "products">): Item[] => lines.map((line) => ({
  line,
  product: products.find(({ slug }) => slug === line.slug)
    ?? { slug: line.slug, name: line.name ?? { en: line.slug, ar: line.slug }, about: { en: "", ar: "" }, category: "", price: line.price, soldOut: true },
}));
