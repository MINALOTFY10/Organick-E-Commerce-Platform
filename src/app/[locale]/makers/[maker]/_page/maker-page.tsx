"use client";

import { Crates } from "@/components/shop/crates";
import { useShop } from "@/components/shop/shop-provider";
import type { MakerId } from "@/lib/shop/makers";
import type { ShelfProduct } from "@/lib/shop/shelf";
import { useLang } from "@/lib/shop/use-lang";
import { STORIES } from "../../../_home/makers/stories";
import { MakerPoster, PosterLink } from "../../_parts/maker-poster";
import { foodFrom, SAY } from "../../_parts/say";
import { Craft } from "./craft";

/** One maker: the poster, the food to buy, how it is made, and the way to the next maker. */
export function MakerPage({ maker, products }: { maker: MakerId; products: ShelfProduct[] }) {
  const { t } = useLang();
  const { makers } = useShop();
  const at = STORIES.findIndex((story) => story.maker === maker), next = STORIES[(at + 1) % STORIES.length];
  return (
    <>
      <MakerPoster story={STORIES[at]} maker={makers[maker]} title="h1" />
      {products.length > 0 && <Crates id="food" title={t(foodFrom(makers[maker].name))} products={products} />}
      <Craft maker={maker} />
      <PosterLink story={next} maker={makers[next.maker]} seed={31} lean={1} flip before={t(SAY.next)} />
    </>
  );
}
