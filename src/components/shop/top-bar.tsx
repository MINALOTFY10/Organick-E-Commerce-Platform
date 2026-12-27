"use client";

import { MapPin, UserRound } from "lucide-react";
import { useTranslations } from "next-intl";
import { Suspense } from "react";
import { Ink } from "@/components/paper/ink";
import { tornStrip } from "@/components/paper/torn";
import { Link, usePathname } from "@/i18n/navigation";
import { useLang } from "@/lib/shop/use-lang";
import { LangLink } from "./lang-link";
import { useArrival } from "./use-arrival";
import { useOrder } from "./use-order";
import s from "./top-bar.module.css";

const EDGES = { "--sheet": tornStrip(0.3, 29), "--ink": tornStrip(0.3, 47, 0.45) } as React.CSSProperties;

export function TopBar() {
  const { t } = useLang();
  const copy = useTranslations("shop");
  const { area } = useOrder(), arrival = useArrival();
  const pathname = usePathname(), isHome = pathname === "/";
  return (
    <header className={s.bar}>
      <div className={s.sheet} style={EDGES} aria-hidden>
        <div className={s.lift}><div className={s.white} /></div>
        <Ink className={s.paper} eager />
      </div>
      <Link href="/" className={s.logo}>{copy("brand")}</Link>
      <Link href="/products" className={s.food} aria-current={pathname === "/products" ? "page" : undefined}>{copy("food")}</Link>
      {/* A plain link on the home page, so that it only scrolls */}
      <Link href={isHome ? "#map" : "/#map"} className={s.area} aria-label={`${copy("deliverTo")}: ${t(area.name)}`}>
        <MapPin size={20} aria-hidden /> <span>{t(area.name)}</span> <small>{arrival(area.minutes)}</small>
      </Link>
      <Link href="/account" className={s.account} aria-label={copy("account")} aria-current={pathname.startsWith("/account") ? "page" : undefined}><UserRound size={20} aria-hidden /><span>{copy("account")}</span></Link>
      <Suspense><LangLink className={s.lang} /></Suspense>
    </header>
  );
}
