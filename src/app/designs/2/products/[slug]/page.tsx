"use client";

import Link from "next/link";
import { notFound } from "next/navigation";
import { use } from "react";
import { findProduct, relatedTo } from "../../../_shared/catalog";
import { Photo, Quantity } from "../../../_shared/controls";
import { useShop } from "../../../_shared/shop-provider";
import { BASE, DAY } from "../../_ui/moments";
import { Plate } from "../../_ui/plate";
import s from "../../_ui/day.module.css";

export default function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { copy, t, price, lang } = useShop();
  const product = findProduct(use(params).slug);
  if (!product) notFound();
  const parts = DAY.filter((part) => product.moments.includes(part.id));

  return (
    <>
      <article className={s.product} data-part={parts[0].id}>
        <div className={s.bigPlate}><Photo product={product} eager sizes="(min-width: 64rem) 34rem, 90vw" /></div>
        <div className={s.facts}>
          <h1>{t(product.name)}</h1>
          <p className={s.factPrice}>{price(product.price)} {product.was && <s>{price(product.was)}</s>} <span>{t(product.size)}</span></p>
          <p>{t(product.about)}</p>
          <Quantity product={product} className={s.quantityLarge} addLabel={copy.addToBasket} />
          <p className={s.goodFor}>
            {lang === "ar" ? "مناسب لـ" : "Good for"}
            {parts.map(({ id, icon: Icon, name }) => (
              <Link key={id} href={`${BASE}/products?time=${id}`} data-part={id}><Icon size={18} aria-hidden /> {t(name)}</Link>
            ))}
          </p>
        </div>
      </article>
      <section className={s.band}>
        <div className={s.bandHead}><h2>{copy.goesWith}</h2></div>
        <ul className={s.platesRow}>{relatedTo(product, 6).map((item) => <Plate key={item.slug} product={item} />)}</ul>
      </section>
    </>
  );
}
