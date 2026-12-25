"use client";

import Link from "next/link";
import { BREAKFAST, onOffer } from "../_shared/catalog";
import { useShop } from "../_shared/shop-provider";
import { Item } from "./_ui/item";
import { BASE } from "./_ui/shell";
import s from "./_ui/aubergine.module.css";

const WORDS = {
  title: { en: "Six good things for breakfast", ar: "ست حاجات حلوة للفطار" },
  line: { en: "Chosen for tomorrow morning. Order tonight, or have them within the hour.", ar: "مختارينهم لبكرة الصبح. اطلب بالليل، أو خليهم عندك خلال ساعة." },
  more: { en: "See everything we sell", ar: "شوف كل اللي عندنا" },
  offers: { en: "A little less this week", ar: "أقل شوية الأسبوع ده" },
};

export default function Home() {
  const { t } = useShop();
  return (
    <>
      <div className={s.intro}>
        <h1>{t(WORDS.title)}</h1>
        <p>{t(WORDS.line)}</p>
      </div>
      <ul className={s.staggered}>
        {BREAKFAST.slice(0, 6).map((product, index) => <Item key={product.slug} product={product} eager={index < 2} />)}
      </ul>
      <Link href={`${BASE}/products`} className={s.textLink}>{t(WORDS.more)}</Link>
      <h2 className={s.section}>{t(WORDS.offers)}</h2>
      <ul className={s.even}>{onOffer().slice(0, 3).map((product) => <Item key={product.slug} product={product} />)}</ul>
    </>
  );
}
