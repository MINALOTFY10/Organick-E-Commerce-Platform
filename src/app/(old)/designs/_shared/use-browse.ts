"use client";

/** Search, category and order of the products page. They live in the address, so a link keeps them. */

import { useSearchParams } from "next/navigation";
import { CATEGORIES, type CategoryId } from "./catalog";
import { browse, type Sort } from "./search";

type Filter = CategoryId | "offers" | null;

const SORTS: Sort[] = ["popular", "low", "high"];

export function useBrowse() {
  const params = useSearchParams();
  const query = params.get("q") ?? "";
  const rawCategory = params.get("cat");
  const category: Filter =
    rawCategory === "offers" ? "offers" : (CATEGORIES.find((item) => item.id === rawCategory)?.id ?? null);
  const sort = SORTS.find((item) => item === params.get("sort")) ?? "popular";

  const set = (key: "q" | "cat" | "sort", value: string | null) => {
    const next = new URLSearchParams(window.location.search);
    if (value) next.set(key, value);
    else next.delete(key);
    const search = next.toString();
    window.history.replaceState(null, "", search ? `?${search}` : window.location.pathname);
  };

  return {
    query,
    category,
    sort,
    results: browse({ query, category, sort }),
    setQuery: (value: string) => set("q", value),
    setCategory: (value: Filter) => set("cat", value),
    setSort: (value: Sort) => set("sort", value === "popular" ? null : value),
    clear: () => window.history.replaceState(null, "", window.location.pathname),
  };
}
