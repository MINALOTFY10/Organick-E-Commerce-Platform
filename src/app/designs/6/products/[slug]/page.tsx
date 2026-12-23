"use client";

import { notFound } from "next/navigation";
import { use } from "react";
import { findProduct, relatedTo } from "../../../_shared/catalog";
import { Photo, Quantity } from "../../../_shared/controls";
import { useShop } from "../../../_shared/shop-provider";
import { Stop, StreetSign } from "../../_ui/stop";
import s from "../../_ui/street.module.css";

const GOES_WITH = { en: "On the same street", ar: "في نفس الشارع" };

export default function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { copy, t, price, area, number } = useShop();
  const product = findProduct(use(params).slug);
  if (!product) notFound();

  return (
    <>
      <article className={s.product}>
        <div className={s.productPicture}><Photo product={product} trim eager sizes="(min-width: 64rem) 24rem, 90vw" /></div>
        <div>
          <h1>{t(product.name)}</h1>
          <p className={s.bigPrice}>{price(product.price)} {product.was && <s>{price(product.was)}</s>}</p>
          <p>{t(product.about)} {t(product.size)}.</p>
          <p className={s.eta}>{copy.deliverTo} {t(area.name)}{copy.comma}{number(area.minutes)} {copy.minutes}</p>
          <Quantity product={product} className={s.quantityLarge} addLabel={copy.addToBasket} />
        </div>
      </article>
      <StreetSign name={GOES_WITH} />
      <ul className={s.stops}>{relatedTo(product, 3).map((item) => <Stop key={item.slug} product={item} />)}</ul>
    </>
  );
}
