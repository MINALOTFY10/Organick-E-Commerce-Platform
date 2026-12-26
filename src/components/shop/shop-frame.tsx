"use client";

import { useTranslations } from "next-intl";
import { Footer } from "./footer";
import { OrderBar } from "./order-bar";
import s from "./shop-frame.module.css";
import { TopBar } from "./top-bar";
import { useOrder } from "./use-order";

/** What every page of the shop has around it. The last section of a page lies --lap under the footer. */
export function ShopFrame({ children }: { children: React.ReactNode }) {
  const copy = useTranslations("shop");
  const { totals, problem } = useOrder();
  return (
    <div className={s.frame} data-order={totals.count > 0 || problem !== null || undefined}>
      <a href="#content" className={s.skip}>{copy("skip")}</a>
      <TopBar />
      <main id="content" tabIndex={-1}>{children}</main>
      <Footer />
      <OrderBar />
    </div>
  );
}
