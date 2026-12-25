"use client";

import Link from "next/link";
import { findProduct, onOffer, type Product } from "../_shared/catalog";
import { Photo, Quantity } from "../_shared/controls";
import type { Text } from "../_shared/lang";
import { useShop } from "../_shared/shop-provider";
import { Tile } from "./_ui/tile";
import { BASE, TONES } from "./_ui/tones";
import s from "./_ui/poster.module.css";

const HERO: Record<"line", Text> = {
  line: { en: "Eggs, bread, milk and honey, carried to your door.", ar: "بيض وعيش ولبن وعسل، لحد باب البيت." },
};
const OFFERS: Text = { en: "Cheaper this week", ar: "أرخص الأسبوع ده" };

const POSTERS: { slug: string; title: Text; line: Text }[] = [
  { slug: "mangoes", title: { en: "Mango season", ar: "موسم المانجا" }, line: { en: "Two or three in a kilo, sweet to the stone.", ar: "اتنين أو تلاتة في الكيلو، مسكرة لحد النواية." } },
  { slug: "bell-peppers", title: { en: "Fill the pan", ar: "املا الطاسة" }, line: { en: "Red and yellow peppers in one bag.", ar: "فلفل أحمر وأصفر في كيس واحد." } },
  { slug: "whole-wheat-bread", title: { en: "Bread by eight", ar: "العيش الساعة ٨" }, line: { en: "The first loaves leave when we open.", ar: "أول رغيف بيخرج أول ما نفتح." } },
];

function BigPoster({ product, title, line }: { product: Product; title: Text; line: Text }) {
  const { t, price, copy } = useShop();
  return (
    <section className={s.poster} data-tone={TONES[product.category]}>
      <div className={s.posterText}>
        <h2>{t(title)}</h2>
        <p>{t(line)}</p>
        <div className={s.posterBuy}>
          <Quantity product={product} className={s.quantityLarge} addLabel={copy.addToBasket} />
          <Link href={`${BASE}/products/${product.slug}`}>{t(product.name)}{copy.comma}{t(product.size)}</Link>
        </div>
      </div>
      <div className={s.posterPicture}>
        <span className={s.star}><Photo product={product} trim sizes="(min-width: 64rem) 34rem, 85vw" /></span>
        <b className={s.burst}>{price(product.price)}</b>
      </div>
    </section>
  );
}

export default function Home() {
  const { t, copy, lang, number, area } = useShop();
  const minutes = number(area.minutes);
  const eggs = findProduct("free-range-eggs");

  return (
    <>
      <section className={s.hero} data-tone="tomato">
        <div className={s.posterText}>
          <h1>{lang === "ar" ? `الفطار عندك في ${minutes} دقيقة` : `Breakfast in ${minutes} minutes`}</h1>
          <p>{t(HERO.line)}</p>
          <Link href={`${BASE}/products`} className={s.primary}>{copy.startShopping}</Link>
        </div>
        {eggs && <span className={s.star}><Photo product={eggs} trim eager sizes="(min-width: 64rem) 40rem, 90vw" /></span>}
      </section>
      {POSTERS.slice(0, 1).map(({ slug, ...words }) => {
        const product = findProduct(slug);
        return product && <BigPoster key={slug} product={product} {...words} />;
      })}
      <section>
        <h2 className={s.strip}>{t(OFFERS)}</h2>
        <ul className={s.wall}>{onOffer().slice(0, 4).map((product) => <Tile key={product.slug} product={product} />)}</ul>
      </section>
      {POSTERS.slice(1).map(({ slug, ...words }) => {
        const product = findProduct(slug);
        return product && <BigPoster key={slug} product={product} {...words} />;
      })}
    </>
  );
}
