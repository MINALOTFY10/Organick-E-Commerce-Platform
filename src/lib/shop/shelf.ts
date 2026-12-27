/** Everything that is for sale, in groups, and how a visitor finds something in it. */

import { CATEGORIES, PRODUCTS, type CategoryId } from "./catalog";
import type { Text } from "./lang";
import { MADE_BY, type MakerId } from "./makers";
import { normalise } from "./normalise";
import { BREAKFASTS, type Goods } from "./shop-data";

export interface ShelfProduct extends Goods {
  /** Its id in the shop. The built-in shelf does not know it. */
  id?: string;
  /** One line about it. */
  about: Text;
  category: string;
  size?: Text;
  /** The price before the offer. */
  was?: number;
  maker?: MakerId;
  /** The shop's own photo. Most products have a better one, see food-photos.ts. */
  image?: string;
}

export interface Category { slug: string; name: Text }

export interface Shelf { categories: Category[]; products: ShelfProduct[] }

/** What a visitor asks for. */
export interface Wish { words?: string; category?: string; cheapFirst?: boolean }

/** Not a real category: everything that costs less today. */
export const OFFERS = "offers";

export const isOffer = ({ price, was }: ShelfProduct) => was !== undefined && was > price;

/** A name that starts with the words comes first, then a name with a word that starts with them. */
function rank({ name }: ShelfProduct, words: string): number {
  const names = [name.en, name.ar].map(normalise);
  if (names.some((one) => one.startsWith(words))) return 0;
  return names.some((one) => one.includes(` ${words}`)) ? 1 : 2;
}

/** One or many, and with or without "the": strawberry finds strawberries, and الطماطم finds طماطم. */
const stem = (word: string) => (word.length < 4 ? word : word.replace(/(?:ies|es|s|y)$/, "").replace(/^ال/, "").replace(/ه$/, ""));

/** Every word must be in the names of the product or of its category, in either language. The API has the same rule, only without the endings (ProductSearch.cs). */
export function find({ categories, products }: Shelf, { words = "", category, cheapFirst }: Wish): ShelfProduct[] {
  const asked = normalise(words), all = asked.split(" ");
  const groups = new Map(categories.map(({ slug, name }) => [slug, normalise(`${name.en} ${name.ar}`)]));
  const inCategory = (one: ShelfProduct) => !category || (category === OFFERS ? isOffer(one) : one.category === category);
  const fits = (one: ShelfProduct) => {
    const text = `${normalise(`${one.name.en} ${one.name.ar}`)} ${groups.get(one.category) ?? ""}`;
    const stems = text.split(" ").map(stem);
    return all.every((word) => text.includes(word) || stems.includes(stem(word)));
  };
  return products.filter((one) => inCategory(one) && fits(one))
    .sort((a, b) => (cheapFirst ? a.price - b.price : asked ? rank(a, asked) - rank(b, asked) : 0));
}

export const inGroups = ({ categories }: Shelf, products: ShelfProduct[]) =>
  categories.map((category) => ({ category, products: products.filter((one) => one.category === category.slug) })).filter(({ products: { length } }) => length > 0);

/** The built-in names of the categories are older than the ones of the shop. */
const slugOf = (id: CategoryId) => ({ dairy: "dairy-and-eggs", meat: "meat-and-fish" } as Partial<Record<CategoryId, string>>)[id] ?? id;

/** For the first visitor after a quiet time: the API sleeps then, and the page does not wait for it. */
export const BUILT_IN_SHELF: Shelf = {
  categories: [{ slug: "breakfast", name: { en: "Breakfast", ar: "فطار" } }, ...CATEGORIES.map(({ id, name }) => ({ slug: slugOf(id), name }))],
  products: [
    ...BREAKFASTS.map((one) => ({ ...one, category: "breakfast", soldOut: false })),
    ...PRODUCTS.map(({ slug, name, price, size, was, about, category }) => ({ slug, name, price, size, was, about, category: slugOf(category), soldOut: false })),
  ].map((one) => ({ ...one, maker: MADE_BY[one.slug] })),
};
