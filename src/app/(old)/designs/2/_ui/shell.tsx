"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ShoppingBag } from "lucide-react";
import { AreaSelect, LangButton } from "../../_shared/controls";
import { ReviewBar } from "../../_shared/review-bar";
import { useShop } from "../../_shared/shop-provider";
import { BASE, DAY } from "./moments";
import s from "./day.module.css";

function DayBar() {
  const { copy, t } = useShop();
  const active = useSearchParams().get("time");
  return (
    <nav className={s.dayBar} aria-label={copy.shop}>
      {DAY.map(({ id, icon: Icon, name }) => (
        <Link key={id} href={`${BASE}/products?time=${id}`} data-part={id} aria-current={active === id ? "page" : undefined}>
          <Icon size={22} aria-hidden />
          {t(name)}
        </Link>
      ))}
    </nav>
  );
}

export function Shell({ fontClass, children }: { fontClass: string; children: React.ReactNode }) {
  const { lang, dir, copy, basket, number } = useShop();
  return (
    <div data-design="2" lang={lang} dir={dir} className={`${fontClass} ${s.root}`}>
      <header className={s.header}>
        <Link href={BASE} className={s.brand}>{copy.brand}</Link>
        <AreaSelect className={s.area} />
        <LangButton className={s.lang} />
        <Link href={`${BASE}/cart`} className={s.bag} aria-label={`${copy.basket}: ${number(basket.count)}`}>
          <ShoppingBag size={22} aria-hidden />
          <b>{number(basket.count)}</b>
        </Link>
      </header>
      <DayBar />
      {children}
      <footer className={s.footer}>
        <p>{copy.hours}</p>
        <p>{copy.demo}</p>
      </footer>
      <ReviewBar current={2} />
    </div>
  );
}
