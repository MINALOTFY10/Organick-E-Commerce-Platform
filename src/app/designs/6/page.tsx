"use client";

import { BREAKFAST, onOffer } from "../_shared/catalog";
import { useShop } from "../_shared/shop-provider";
import { BASE } from "./_ui/shell";
import { Stop, StreetSign } from "./_ui/stop";
import s from "./_ui/street.module.css";

const WORDS = {
  hint: { en: "Not your area? Tap another sign on the map.", ar: "مش منطقتك؟ دوس على يافطة تانية في الخريطة." },
  breakfast: { en: "Breakfast street", ar: "شارع الفطار" },
  offers: { en: "Offers square", ar: "ميدان العروض" },
};

export default function Home() {
  const { t, lang, area, number } = useShop();
  const minutes = number(area.minutes);
  return (
    <>
      <div className={s.arrival}>
        <h1>{lang === "ar" ? `عند باب بيتك في ${t(area.name)} خلال ${minutes} دقيقة` : `At your door in ${t(area.name)} in ${minutes} minutes`}</h1>
        <p>{t(WORDS.hint)}</p>
      </div>
      <StreetSign name={WORDS.breakfast} href={`${BASE}/products`} />
      <ul className={s.stops}>{BREAKFAST.slice(0, 6).map((product) => <Stop key={product.slug} product={product} />)}</ul>
      <StreetSign name={WORDS.offers} href={`${BASE}/products?cat=offers`} />
      <ul className={s.stops}>{onOffer().map((product) => <Stop key={product.slug} product={product} />)}</ul>
    </>
  );
}
