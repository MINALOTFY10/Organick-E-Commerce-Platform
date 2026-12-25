"use client";

import { useState } from "react";
import { useShop } from "../_shared/shop-provider";
import { Bread } from "./_bread/bread";
import type { BreadDesign } from "./_bread/designs";
import type { KitchenDesign } from "./_kitchen/designs";
import { Kitchen } from "./_kitchen/kitchen";
import type { MakersDesign } from "./_makers/designs";
import { Makers } from "./_makers/makers";
import { DeliveryMap } from "./_map/delivery-map";
import type { OrangesDesign } from "./_oranges/designs";
import { Oranges } from "./_oranges/oranges";
import { Laid } from "./_paper/laid";
import { Footer } from "./_parts/footer";
import { OrderBar } from "./_parts/order-bar";
import { useOrder } from "./_parts/order-provider";
import { TopBar } from "./_parts/top-bar";
import { WrapMaker } from "./_wrap/wrap-maker";
import { WRAPS } from "./_wrap/wraps";
import s from "./home.module.css";

interface HomeProps { fontClass: string; makers: MakersDesign; oranges: OrangesDesign; kitchen: KitchenDesign; bread: BreadDesign }

export function Home({ fontClass, makers, oranges, kitchen, bread }: HomeProps) {
  const { lang, dir } = useShop();
  const { totals } = useOrder();
  const [wrap, setWrap] = useState(WRAPS[0]);
  const [folded, setFolded] = useState(false);
  return (
    <div data-design="home" lang={lang} dir={dir} className={`${s.root} ${fontClass}`} data-order={totals.count > 0 || undefined}>
      <TopBar />
      <WrapMaker wrap={wrap} onChoose={setWrap} folded={folded} onFold={setFolded} />
      <Laid seed={17} lean={-1}><Makers design={makers} mine={wrap.makers} /></Laid>
      <Laid seed={67} lean={1}><Oranges design={oranges} /></Laid>
      <Kitchen design={kitchen} />
      <Laid seed={41} lean={-1}><Bread design={bread} afterPink={kitchen === "List"} /></Laid>
      <Laid seed={3} lean={1}><DeliveryMap /></Laid>
      <Footer />
      <OrderBar />
    </div>
  );
}
