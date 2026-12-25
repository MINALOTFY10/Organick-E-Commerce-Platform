"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { CATEGORIES } from "../../_shared/catalog";
import { AreaSelect, LangButton } from "../../_shared/controls";
import { ReviewBar } from "../../_shared/review-bar";
import { useShop } from "../../_shared/shop-provider";
import s from "./aubergine.module.css";

export const BASE = "/designs/5";

/** Desktop only: the whole shop as a quiet list of words. */
function Sidebar() {
  const { copy, t } = useShop();
  const category = useSearchParams().get("cat");
  const onProducts = usePathname() === `${BASE}/products`;
  const current = (active: boolean) => (onProducts && active ? "page" : undefined);
  return (
    <nav className={s.sidebar} aria-label={copy.shop}>
      <Link href={`${BASE}/products`} aria-current={current(!category)}>{copy.all}</Link>
      {CATEGORIES.map((item) => (
        <Link key={item.id} href={`${BASE}/products?cat=${item.id}`} aria-current={current(category === item.id)}>{t(item.name)}</Link>
      ))}
      <Link href={`${BASE}/products?cat=offers`} aria-current={current(category === "offers")}>{copy.offers}</Link>
    </nav>
  );
}

/** One floating pill holds the way around on a phone, and the basket everywhere. */
function Pill() {
  const { copy, basket, price } = useShop();
  return (
    <nav className={s.pill} aria-label={copy.menu}>
      <Link href={BASE}>{copy.home}</Link>
      <Link href={`${BASE}/products`}>{copy.shop}</Link>
      <Link href={`${BASE}/cart`} data-basket>{copy.basket} <b>{price(basket.subtotal)}</b></Link>
    </nav>
  );
}

export function Shell({ fontClass, children }: { fontClass: string; children: React.ReactNode }) {
  const { lang, dir, copy } = useShop();
  const paying = /\/(cart|checkout)$/.test(usePathname());
  return (
    <div data-design="5" lang={lang} dir={dir} className={`${fontClass} ${s.root}`}>
      <div className={s.frame}>
        <header className={s.header}>
          <Link href={BASE} className={s.brand}>{copy.brand}</Link>
          <Sidebar />
          <div className={s.settings}>
            <AreaSelect className={s.area} />
            <LangButton className={s.lang} />
          </div>
        </header>
        <div className={s.content}>{children}</div>
      </div>
      <footer className={s.footer}>
        <p>{copy.hours}</p>
        <p>{copy.demo}</p>
      </footer>
      <ReviewBar current={5} />
      {!paying && <Pill />}
    </div>
  );
}
