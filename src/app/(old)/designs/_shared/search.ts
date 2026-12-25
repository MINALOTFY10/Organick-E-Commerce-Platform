/** Finding products by name in Arabic or English. */

import { CATEGORIES, PRODUCTS, type CategoryId, type Product } from "./catalog";
import { normalise } from "@/lib/shop/normalise";

export type Sort = "popular" | "low" | "high";

const INDEX = PRODUCTS.map((product) => {
  const category = CATEGORIES.find((item) => item.id === product.category)!;
  return {
    product,
    names: normalise(`${product.name.en} ${product.name.ar}`).split(" "),
    category: normalise(`${category.name.en} ${category.name.ar}`).split(" "),
  };
});

const startsAny = (words: string[], word: string) => words.some((candidate) => candidate.startsWith(word));

export function searchProducts(query: string): Product[] {
  const words = normalise(query).split(" ").filter(Boolean);
  if (words.length === 0) return PRODUCTS;
  const byName = INDEX.filter((entry) => words.every((word) => startsAny(entry.names, word)));
  const byCategory = INDEX.filter((entry) => !byName.includes(entry) && words.every((word) => startsAny(entry.category, word)));
  return [...byName, ...byCategory].map((entry) => entry.product);
}

export function browse({ query, category, sort }: { query: string; category: CategoryId | "offers" | null; sort: Sort }): Product[] {
  const found = searchProducts(query).filter(
    (product) => category === null || (category === "offers" ? product.was : product.category === category),
  );
  if (sort === "low") return found.toSorted((a, b) => a.price - b.price);
  if (sort === "high") return found.toSorted((a, b) => b.price - a.price);
  return found;
}
