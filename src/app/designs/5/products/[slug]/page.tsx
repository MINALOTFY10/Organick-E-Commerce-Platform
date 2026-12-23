"use client";

import Link from "next/link";
import { notFound } from "next/navigation";
import { use } from "react";
import { categoryName, findProduct, relatedTo } from "../../../_shared/catalog";
import { Photo, Quantity } from "../../../_shared/controls";
import { useShop } from "../../../_shared/shop-provider";
import { Item } from "../../_ui/item";
import { BASE } from "../../_ui/shell";
import s from "../../_ui/aubergine.module.css";

export default function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { copy, t, price } = useShop();
  const product = findProduct(use(params).slug);
  if (!product) notFound();

  return (
    <>
      <article className={s.product}>
        <div className={s.productPicture}><Photo product={product} trim eager sizes="(min-width: 64rem) 44rem, 100vw" /></div>
        <div className={s.details}>
          <h1>{t(product.name)}</h1>
          <p className={s.detailPrice}>{price(product.price)} {product.was && <s>{price(product.was)}</s>}</p>
          <p>{t(product.about)}</p>
          <p>{t(product.size)}{copy.comma}<Link href={`${BASE}/products?cat=${product.category}`}>{t(categoryName(product.category))}</Link></p>
          <Quantity product={product} className={s.quantityLarge} addLabel={copy.addToBasket} />
        </div>
      </article>
      <h2 className={s.section}>{copy.goesWith}</h2>
      <ul className={s.even}>{relatedTo(product, 3).map((item) => <Item key={item.slug} product={item} />)}</ul>
    </>
  );
}
