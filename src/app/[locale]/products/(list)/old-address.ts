import type { Shelf } from "@/lib/shop/shelf";

type Param = string | string[] | undefined;
export interface OldSearch { search?: Param; category?: Param }

const one = (value: Param) => (Array.isArray(value) ? value[0] : value)?.trim() ?? "";

/** The shop before the new design wrote `?search=honey&category=Meat`. The same search in the new words, or nothing for a new address. */
export function fromOldAddress({ search, category }: OldSearch, { categories }: Pick<Shelf, "categories">) {
  if (search === undefined && category === undefined) return null;
  const words = one(search), old = one(category).toLowerCase();
  // "Meat" is now "Meat and fish"
  const kind = old && categories.find(({ slug, name }) => slug === old || name.en.toLowerCase().startsWith(old));
  return { ...(words && { q: words }), ...(kind && { in: kind.slug }) };
}
