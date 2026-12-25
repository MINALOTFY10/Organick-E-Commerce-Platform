"use client";

import { DeliveryMap } from "@/components/map/delivery-map";
import { Laid } from "@/components/paper/laid";
import { Bread } from "./bread/bread";
import type { BreadDesign } from "./bread/designs";
import type { KitchenDesign } from "./kitchen/designs";
import { Kitchen } from "./kitchen/kitchen";
import type { MakersDesign } from "./makers/designs";
import { Makers } from "./makers/makers";
import type { OrangesDesign } from "./oranges/designs";
import { Oranges } from "./oranges/oranges";
import { useBanner } from "./wrap/use-banner";
import { WrapMaker } from "./wrap/wrap-maker";

interface HomeProps { makers: MakersDesign; oranges: OrangesDesign; kitchen: KitchenDesign; bread: BreadDesign }

/** The sections of the home page, from top to bottom. The frame around them belongs to all pages. */
export function Home({ makers, oranges, kitchen, bread }: HomeProps) {
  const { wrap } = useBanner();
  return (
    <>
      <WrapMaker />
      <Laid seed={17} lean={-1}><Makers design={makers} mine={wrap.makers} /></Laid>
      <Laid seed={67} lean={1}><Oranges design={oranges} /></Laid>
      <Kitchen design={kitchen} />
      <Laid seed={41} lean={-1}><Bread design={bread} afterPink={kitchen === "List"} /></Laid>
      <Laid seed={3} lean={1}><DeliveryMap /></Laid>
    </>
  );
}
