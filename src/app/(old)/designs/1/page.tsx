"use client";

import Link from "next/link";
import { BREAKFAST, CATEGORIES, inCategory, onOffer, type Product } from "../_shared/catalog";
import { useShop } from "../_shared/shop-provider";
import { Shelf } from "./_ui/shelf";
import { BASE } from "./_ui/shell";
import s from "./_ui/shelf.module.css";

const WORDS = {
  title: { en: "The whole shop, one shelf at a time", ar: "السوبرماركت كله، رف رف" },
  intro: { en: "Walk along, pick what you need, and we bring it to your door.", ar: "اتمشى بين الرفوف، اختار اللي محتاجه، ونوصله لحد بابك." },
  breakfast: { en: "Breakfast shelf", ar: "رف الفطار" },
  offers: { en: "Cheaper this week", ar: "أرخص الأسبوع ده" },
  see: { en: "See all", ar: "شوف الكل" },
};

function ShelfSection({ title, link, products, eager }: { title: string; link: string; products: Product[]; eager?: boolean }) {
  const { t } = useShop();
  return (
    <section>
      <div className={s.shelfHead}>
        <h2>{title}</h2>
        <Link href={link}>{t(WORDS.see)}</Link>
      </div>
      <Shelf products={products} kind="row" eager={eager} />
    </section>
  );
}

export default function Home() {
  const { t } = useShop();
  return (
    <>
      <div className={s.intro}>
        <h1>{t(WORDS.title)}</h1>
        <p>{t(WORDS.intro)}</p>
      </div>
      <ShelfSection eager title={t(WORDS.breakfast)} link={`${BASE}/products`} products={BREAKFAST} />
      <ShelfSection title={t(WORDS.offers)} link={`${BASE}/products?cat=offers`} products={onOffer()} />
      {CATEGORIES.map((category) => (
        <ShelfSection
          key={category.id}
          title={t(category.name)}
          link={`${BASE}/products?cat=${category.id}`}
          products={inCategory(category.id)}
        />
      ))}
    </>
  );
}
