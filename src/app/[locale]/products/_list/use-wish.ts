import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { OFFERS, type Shelf, type Wish } from "@/lib/shop/shelf";

/** What the visitor asks for. It is also in the address, so a search can be shared, and "back" finds it again. */
export function useWish({ categories }: Shelf) {
  const address = useSearchParams();
  const [wish, setWish] = useState<Wish>(() => {
    const category = address.get("in") ?? undefined;
    const known = category === OFFERS || categories.some(({ slug }) => slug === category);
    return { words: address.get("q") ?? "", category: known ? category : undefined, cheapFirst: address.get("by") === "price" };
  });

  const change = (part: Wish) => {
    const next = { ...wish, ...part };
    setWish(next);
    const query = new URLSearchParams(window.location.search);
    for (const [key, value] of [["q", next.words?.trim()], ["in", next.category], ["by", next.cheapFirst && "price"]] as const) {
      if (value) query.set(key, value);
      else query.delete(key);
    }
    window.history.replaceState(null, "", `${window.location.pathname}${query.size > 0 ? `?${query}` : ""}`);
  };

  return { wish, change };
}
