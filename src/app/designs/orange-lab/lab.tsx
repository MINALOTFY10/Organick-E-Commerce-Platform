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
import { Letter, Sunrise } from "./versions";
import s from "./lab.module.css";

const VERSIONS = { a: () => <Banner poster={ORANGES} />, b: Sunrise, c: Letter };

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
      <div id="orange" className={s.anchor}><Oranges /></div>
      <Stall />
      <Banner poster={BREAD} />
      <DeliveryMap />
      <Footer />
      <OrderBar />
      <nav className={s.switch} aria-label="Test versions">
        {Object.keys(VERSIONS).map((name) => <Link key={name} href={`?v=${name}`} scroll={false} aria-current={name === version || undefined}>{name.toUpperCase()}</Link>)}
      </nav>
    </div>
  );
}
