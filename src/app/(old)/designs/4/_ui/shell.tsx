"use client";

import Link from "next/link";
import { useRef } from "react";
import { Menu, X } from "lucide-react";
import { CATEGORIES } from "../../_shared/catalog";
import { AreaSelect, LangButton } from "../../_shared/controls";
import { ReviewBar } from "../../_shared/review-bar";
import { useShop } from "../../_shared/shop-provider";
import { BASE, TONES } from "./tones";
import s from "./poster.module.css";

/** Full-screen menu. The native dialog keeps focus inside and closes on Escape. */
function PosterMenu() {
  const { copy, t } = useShop();
  const dialog = useRef<HTMLDialogElement>(null);
  const close = () => dialog.current?.close();

  return (
    <>
      <button type="button" className={s.menuButton} onClick={() => dialog.current?.showModal()}>
        <Menu size={24} aria-hidden /> {copy.menu}
      </button>
      <dialog ref={dialog} className={s.menu} aria-label={copy.menu}>
        <button type="button" className={s.close} onClick={close} aria-label={copy.close}><X size={28} aria-hidden /></button>
        <nav>
          <Link href={`${BASE}/products?cat=offers`} data-tone="tomato" onClick={close}>{copy.offers}</Link>
          {CATEGORIES.map((item) => (
            <Link key={item.id} href={`${BASE}/products?cat=${item.id}`} data-tone={TONES[item.id]} onClick={close}>{t(item.name)}</Link>
          ))}
          <Link href={`${BASE}/products`} data-tone="hibiscus" onClick={close}>{copy.all}</Link>
        </nav>
      </dialog>
    </>
  );
}

export function Shell({ fontClass, children }: { fontClass: string; children: React.ReactNode }) {
  const { lang, dir, copy, basket, number } = useShop();
  return (
    <div data-design="4" lang={lang} dir={dir} className={`${fontClass} ${s.root}`}>
      <header className={s.header}>
        <Link href={BASE} className={s.brand}>{copy.brand}</Link>
        <LangButton className={s.lang} />
        <Link href={`${BASE}/cart`} className={s.basketLink}>{copy.basket} <b>{number(basket.count)}</b></Link>
        <PosterMenu />
      </header>
      {children}
      <footer className={s.footer}>
        <AreaSelect className={s.area} />
        <p>{copy.hours}</p>
        <p>{copy.demo}</p>
      </footer>
      <ReviewBar current={4} />
    </div>
  );
}
