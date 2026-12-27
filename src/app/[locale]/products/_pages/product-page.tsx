"use client";

import type { Shelf, ShelfProduct } from "@/lib/shop/shelf";
import { LookSwitch } from "../_parts/look-switch";
import type { Looks } from "../_parts/looks";
import { Full } from "./full";
import { Half } from "./half";
import { More } from "./more";

const PAGE = { Full, Half };

/** One product, and what lies next to it. */
export function ProductPage({ product, shelf, looks }: { product: ShelfProduct; shelf: Shelf; looks: Looks }) {
  const Look = PAGE[looks.page];
  return (
    <>
      <Look product={product} shelf={shelf} />
      <More product={product} shelf={shelf} />
      <LookSwitch looks={looks} />
    </>
  );
}
