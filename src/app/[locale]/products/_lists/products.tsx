"use client";

import { useDeferredValue } from "react";
import { find, type Shelf } from "@/lib/shop/shelf";
import { Finder } from "../_parts/finder";
import { LookSwitch } from "../_parts/look-switch";
import type { Looks } from "../_parts/looks";
import { Nothing } from "../_parts/nothing";
import { useWish } from "../_parts/use-wish";
import { Slip } from "./slip";
import { Stalls } from "./stalls";
import { Wall } from "./wall";

const LIST = { Wall, Slip, Stalls };

/** Everything that is for sale, and the line to look for something in it. */
export function Products({ shelf, looks }: { shelf: Shelf; looks: Looks }) {
  const { wish, change } = useWish(shelf);
  const products = find(shelf, wish);
  // The letters that you type come first, the photos may come a moment later
  const shown = useDeferredValue(products);
  const List = LIST[looks.list];
  return (
    <>
      <Finder shelf={shelf} wish={wish} count={products.length} onChange={change} />
      {shown.length > 0 ? <List shelf={shelf} products={shown} /> : <Nothing onAll={() => change({ words: "", category: undefined })} />}
      <LookSwitch looks={looks} />
    </>
  );
}
