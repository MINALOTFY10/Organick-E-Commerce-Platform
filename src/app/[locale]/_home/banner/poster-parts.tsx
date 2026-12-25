"use client";

import { useLang } from "@/lib/shop/use-lang";
import type { Poster } from "./posters";

/** The pieces that the designs of both banners share. */

export function Title({ poster, className }: { poster: Poster; className: string }) {
  const { t } = useLang();
  return <h2 id={poster.id} className={className}>{t(poster.title)}</h2>;
}
