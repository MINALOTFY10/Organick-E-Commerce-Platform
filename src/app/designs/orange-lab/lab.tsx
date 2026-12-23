"use client";

import Link from "next/link";
import { useState } from "react";
import { useShop } from "../_shared/shop-provider";
import { Banner } from "../home/_banner/banner";
import { BREAD, ORANGES } from "../home/_banner/posters";
import { Makers } from "../home/_makers/makers";
import { DeliveryMap } from "../home/_map/delivery-map";
import { Footer } from "../home/_parts/footer";
import { OrderBar } from "../home/_parts/order-bar";
import { useOrder } from "../home/_parts/order-provider";
import { TopBar } from "../home/_parts/top-bar";
import { Stall } from "../home/_stall/stall";
import { WrapMaker } from "../home/_wrap/wrap-maker";
import { WRAPS } from "../home/_wrap/wraps";
import home from "../home/home.module.css";
import { Sunrise } from "../home/_banner/sunrise";
import { BigOne, Heap } from "./versions";
import s from "./lab.module.css";

const VERSIONS = { a: Sunrise, b: Heap, c: BigOne };
const NAMES = { a: "Sunrise", b: "The heap", c: "The big one" };

export function Lab({ version, fontClass }: { version: keyof typeof VERSIONS; fontClass: string }) {
  const { lang, dir } = useShop();
  const { totals } = useOrder();
  const [wrap, setWrap] = useState(WRAPS[0]);
  const [folded, setFolded] = useState(false);
  const Oranges = VERSIONS[version];
  return (
    <div data-design="home" lang={lang} dir={dir} className={`${home.root} ${fontClass}`} data-order={totals.count > 0 || undefined}>
      <TopBar />
      <WrapMaker wrap={wrap} onChoose={setWrap} folded={folded} onFold={setFolded} />
      <Makers design="Open" mine={wrap.makers} />
      <div id="orange" className={s.anchor}><Oranges poster={ORANGES} /></div>
      <Stall />
      <Banner poster={BREAD} />
      <DeliveryMap />
      <Footer />
      <OrderBar />
      <nav className={s.switch} aria-label="Test versions">
        {(["a", "b", "c"] as const).map((name) => <Link key={name} href={`?v=${name}`} scroll={false} aria-current={name === version || undefined}><b>{name.toUpperCase()}</b> {NAMES[name]}</Link>)}
      </nav>
    </div>
  );
}
