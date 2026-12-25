"use client";

import Link from "next/link";
import type { Product } from "../../_shared/catalog";
import { Photo, Quantity } from "../../_shared/controls";
import type { Text } from "../../_shared/lang";
import { useShop } from "../../_shared/shop-provider";
import { BASE } from "./shell";
import s from "./street.module.css";

/** A product in the shop. */
export function Stop({ product }: { product: Product }) {
  const { t, price } = useShop();
  return (
    <li className={s.stop}>
      <Link href={`${BASE}/products/${product.slug}`}>
        <span className={s.stopPicture}><Photo product={product} trim eager sizes="(min-width: 64rem) 14rem, 45vw" /></span>
        <span className={s.stopName}>{t(product.name)}</span>
      </Link>
      <small>{t(product.size)}</small>
      <div className={s.stopBuy}>
        <span className={s.price}>{price(product.price)} {product.was && <s>{price(product.was)}</s>}</span>
        <Quantity product={product} className={s.quantity} addLabel="+" />
      </div>
    </li>
  );
}

/** A blue enamel street sign with both languages, used as a section title. */
export function StreetSign({ name, href }: { name: Text; href?: string }) {
  const { t, lang } = useShop();
  const words = (
    <>
      <span>{t(name)}</span>
      <small lang={lang === "ar" ? "en" : "ar"} aria-hidden>{lang === "ar" ? name.en : name.ar}</small>
    </>
  );
  return <h2 className={s.streetSign}>{href ? <Link href={href}>{words}</Link> : words}</h2>;
}
