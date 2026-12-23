"use client";

import { useState } from "react";
import { useShop } from "../_shared/shop-provider";
import { Banner } from "./_banner/banner";
import { BREAD } from "./_banner/posters";
import type { MakersDesign } from "./_makers/designs";
import { Makers } from "./_makers/makers";
import { DeliveryMap } from "./_map/delivery-map";
import type { OrangesDesign } from "./_oranges/designs";
import { Oranges } from "./_oranges/oranges";
import { Footer } from "./_parts/footer";
import { OrderBar } from "./_parts/order-bar";
import { useOrder } from "./_parts/order-provider";
import { TopBar } from "./_parts/top-bar";
import { Stall } from "./_stall/stall";
import { WrapMaker } from "./_wrap/wrap-maker";
import { WRAPS } from "./_wrap/wraps";
import s from "./home.module.css";

export function Home({ fontClass, makers, oranges }: { fontClass: string; makers: MakersDesign; oranges: OrangesDesign }) {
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
      <Stall />
      <Banner poster={BREAD} />
      <DeliveryMap />
      <Footer />
      <OrderBar />
    </div>
  );
}
