"use client";

import { ButtonLink } from "@/components/form/button";
import { Ink } from "@/components/paper/ink";
import { isOffer, type Shelf } from "@/lib/shop/shelf";
import { useLang } from "@/lib/shop/use-lang";
import { Stall } from "../../products/_list/stall";
import nothing from "../../products/_list/nothing.module.css";
import s from "./offers.module.css";
import { SAY } from "../../products/_parts/say";

/** Everything that costs less today, on one stall. */
export function Offers({ shelf }: { shelf: Shelf }) {
  const { t } = useLang();
  const products = shelf.products.filter(isOffer);
  if (products.length > 0) return <div className={s.offers}><Stall id="offers" title={t(SAY.offers)} products={products} seed={29} alone offers /></div>;
  return (
    <div className={nothing.nothing} data-ground="pink">
      <Ink className={nothing.pink} eager />
      <h1>{t(SAY.noOffers)}</h1>
      <p>{t(SAY.noOffersText)}</p>
      <ButtonLink href="/products">{t(SAY.seeAll)}</ButtonLink>
    </div>
  );
}
