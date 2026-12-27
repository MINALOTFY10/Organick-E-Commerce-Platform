"use client";

import { useDeferredValue } from "react";
import { find, type Shelf } from "@/lib/shop/shelf";
import { Finder } from "./finder";
import { Nothing } from "./nothing";
import { Stalls } from "./stalls";
import { useWish } from "./use-wish";

/** Everything that is for sale, and the line to look for something in it. */
export function Products({ shelf }: { shelf: Shelf }) {
  const { wish, change } = useWish(shelf);
  const products = find(shelf, wish);
  // The letters that you type come first, the photos may come a moment later
  const shown = useDeferredValue(products);
  return (
    <>
      <Finder shelf={shelf} wish={wish} count={products.length} onChange={change} />
      {shown.length > 0 ? <Stalls shelf={shelf} products={shown} /> : <Nothing onAll={() => change({ words: "", category: undefined })} />}
    </>
  );
}
