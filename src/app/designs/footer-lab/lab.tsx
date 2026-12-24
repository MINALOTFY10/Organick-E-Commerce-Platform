"use client";

import Link from "next/link";
import { useState } from "react";
import { useShop } from "../_shared/shop-provider";
import { Bread } from "../home/_bread/bread";
import home from "../home/home.module.css";
import { Kitchen } from "../home/_kitchen/kitchen";
import { Makers } from "../home/_makers/makers";
import { Oranges } from "../home/_oranges/oranges";
import { DeliveryMap } from "../home/_map/delivery-map";
import { OrderBar } from "../home/_parts/order-bar";
import { useOrder } from "../home/_parts/order-provider";
import { TopBar } from "../home/_parts/top-bar";
import { WrapMaker } from "../home/_wrap/wrap-maker";
import { WRAPS } from "../home/_wrap/wraps";
import s from "./lab.module.css";

export type Version = "a" | "b" | "c";
const NAMES: Record<Version, string> = { a: "Tied in", b: "At your door", c: "Good night" };

export function Lab({ version, fontClass, children }: { version: Version; fontClass: string; children: React.ReactNode }) {
  const { lang, dir } = useShop();
  const { totals } = useOrder();
  const [wrap, setWrap] = useState(WRAPS[0]);
  const [folded, setFolded] = useState(false);
  return (
    <div data-design="home" lang={lang} dir={dir} className={`${home.root} ${fontClass}`} data-order={totals.count > 0 || undefined}>
      <TopBar />
      <WrapMaker wrap={wrap} onChoose={setWrap} folded={folded} onFold={setFolded} />
      <Makers design="Open" mine={wrap.makers} />
      <Oranges design="Sunrise" />
      <Kitchen design="Words" />
      <Bread design="Clock" afterPink={false} />
      <DeliveryMap />
      {children}
      <OrderBar />
      <nav className={s.switch} aria-label="Test versions" lang="en" dir="ltr">
        {(["a", "b", "c"] as const).map((name) => <Link key={name} href={`/designs/footer-lab/${name}`} scroll={false} aria-current={name === version || undefined}><b>{name.toUpperCase()}</b> {NAMES[name]}</Link>)}
      </nav>
    </div>
  );
}
