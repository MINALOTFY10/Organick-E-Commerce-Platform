"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MapPin, ShoppingBasket, Store } from "lucide-react";
import { LangButton } from "../../_shared/controls";
import { ReviewBar } from "../../_shared/review-bar";
import { useShop } from "../../_shared/shop-provider";
import { CityMap } from "./city-map";
import s from "./street.module.css";

export const BASE = "/designs/6";

function Tabs({ path }: { path: string }) {
  const { copy, basket, number, t, area } = useShop();
  const tabs = [
    { href: BASE, icon: MapPin, label: t(area.name), active: path === BASE },
    { href: `${BASE}/products`, icon: Store, label: copy.shop, active: path.startsWith(`${BASE}/products`) },
    { href: `${BASE}/cart`, icon: ShoppingBasket, label: `${copy.basket} ${number(basket.count)}`, active: /cart|checkout/.test(path) },
  ];
  return (
    <nav className={s.tabs} aria-label={copy.menu}>
      {tabs.map(({ href, icon: Icon, label, active }) => (
        <Link key={href} href={href} aria-current={active ? "page" : undefined}><Icon size={22} aria-hidden /> {label}</Link>
      ))}
    </nav>
  );
}

export function Shell({ fontClass, children }: { fontClass: string; children: React.ReactNode }) {
  const { lang, dir, copy } = useShop();
  const path = usePathname();
  // A phone shows the map only where choosing an area matters. A desktop always has room for it.
  const mapOnPhone = path === BASE || path.endsWith("/checkout");
  return (
    <div data-design="6" lang={lang} dir={dir} className={`${fontClass} ${s.root}`}>
      <div className={s.frame} data-map={mapOnPhone ? "" : undefined}>
        <CityMap />
        <div className={s.sheet}>
          <header className={s.header}>
            <Link href={BASE} className={s.brand}>{copy.brand}</Link>
            <Tabs path={path} />
            <LangButton className={s.lang} />
          </header>
          <div className={s.content}>{children}</div>
          <footer className={s.footer}>
            <p>{copy.hours}</p>
            <p>{copy.demo}</p>
          </footer>
        </div>
      </div>
      <ReviewBar current={6} />
    </div>
  );
}
