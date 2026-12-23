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
      <Makers design={makers} mine={wrap.makers} />
      <Oranges design={oranges} />
      <Kitchen design={kitchen} />
      <Bread design={bread} afterPink={kitchen === "List"} />
      <DeliveryMap />
      <Footer />
      <OrderBar />
    </div>
  );
}
