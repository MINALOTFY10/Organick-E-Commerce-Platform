"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ShoppingBasket, Search } from "lucide-react";
import { CATEGORIES } from "../../_shared/catalog";
import { AreaSelect, LangButton } from "../../_shared/controls";
import { ReviewBar } from "../../_shared/review-bar";
import { useShop } from "../../_shared/shop-provider";
import s from "./shelf.module.css";

export const BASE = "/designs/1";

function SearchBox() {
  const { copy } = useShop();
  const router = useRouter();
  return (
    <form
      role="search"
      className={s.search}
      onSubmit={(event) => {
        event.preventDefault();
        const query = String(new FormData(event.currentTarget).get("q") ?? "");
        router.push(`${BASE}/products?q=${encodeURIComponent(query)}`);
      }}
    >
      <Search size={20} aria-hidden />
      <input name="q" type="search" aria-label={copy.search} placeholder={copy.searchHint} />
    </form>
  );
}

function Aisles() {
  const { copy, t } = useShop();
  return (
    <nav className={s.aisles} aria-label={copy.category}>
      <Link href={`${BASE}/products?cat=offers`} className={s.offerAisle}>{copy.offers}</Link>
      {CATEGORIES.map((category) => (
        <Link key={category.id} href={`${BASE}/products?cat=${category.id}`}>{t(category.name)}</Link>
      ))}
      <Link href={`${BASE}/products`}>{copy.all}</Link>
    </nav>
  );
}

export function Shell({ fontClass, children }: { fontClass: string; children: React.ReactNode }) {
  const { lang, dir, copy, basket, price, number } = useShop();
  const paying = /\/(cart|checkout)$/.test(usePathname());
  return (
    <div data-design="1" lang={lang} dir={dir} className={`${fontClass} ${s.root}`}>
      <header className={s.header}>
        <Link href={BASE} className={s.brand}>{copy.brand}</Link>
        <AreaSelect className={s.area} />
        <SearchBox />
        <LangButton className={s.lang} />
        <Link href={`${BASE}/cart`} className={s.basketLink}>
          <ShoppingBasket size={22} aria-hidden />
          <span>{copy.basket}</span>
          <b>{number(basket.count)}</b>
        </Link>
      </header>
      <div className={s.store}>
        <Aisles />
        <div className={s.floor}>{children}</div>
      </div>
      <footer className={s.footer}>
        <p>{copy.hours}</p>
        <p>{copy.demo}</p>
      </footer>
      {basket.count > 0 && !paying && (
        <Link href={`${BASE}/cart`} className={s.trolley}>
          <span>{copy.basket} ({number(basket.count)})</span>
          <b>{price(basket.total)}</b>
        </Link>
      )}
      <ReviewBar current={1} />
    </div>
  );
}
