"use client";

import Link from "next/link";
import { useState } from "react";
import { useShop } from "../_shared/shop-provider";
import { Banner } from "../home/_banner/banner";
import { ORANGES } from "../home/_banner/posters";
import home from "../home/home.module.css";
import { OrderBar } from "../home/_parts/order-bar";
import { useOrder } from "../home/_parts/order-provider";
import { TopBar } from "../home/_parts/top-bar";
import { WrapMaker } from "../home/_wrap/wrap-maker";
import { WRAPS } from "../home/_wrap/wraps";
import { BreakOut, Open, Street } from "./versions";
import s from "./lab.module.css";

const VERSIONS = { a: BreakOut, b: Open, c: Street };

export function Lab({ version, fontClass }: { version: keyof typeof VERSIONS; fontClass: string }) {
  const { lang, dir } = useShop();
  const { totals } = useOrder();
  const [wrap, setWrap] = useState(WRAPS[0]);
  const [folded, setFolded] = useState(false);
  const Makers = VERSIONS[version];
  return (
    <div data-design="home" lang={lang} dir={dir} className={`${home.root} ${fontClass}`} data-order={totals.count > 0 || undefined}>
      <TopBar />
      <WrapMaker wrap={wrap} onChoose={setWrap} folded={folded} onFold={setFolded} />
      <Makers mine={wrap.makers} />
      <Banner poster={ORANGES} />
      <OrderBar />
      <nav className={s.switch} aria-label="Test versions">
        {Object.keys(VERSIONS).map((name) => <Link key={name} href={`?v=${name}`} scroll={false} aria-current={name === version || undefined}>{name.toUpperCase()}</Link>)}
      </nav>
    </div>
  );
}
