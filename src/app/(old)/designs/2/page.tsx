"use client";

import Link from "next/link";
import { useState } from "react";
import { forMoment, onOffer } from "../_shared/catalog";
import { Photo } from "../_shared/controls";
import { useShop } from "../_shared/shop-provider";
import { BASE, DAY, partAt } from "./_ui/moments";
import { Plate } from "./_ui/plate";
import s from "./_ui/day.module.css";

const WORDS = {
  see: { en: "See all", ar: "شوف الكل" },
  slider: { en: "Move the sun to change the time of day", ar: "حرك الشمس عشان تغير الوقت" },
  offers: { en: "Good all day: this week's offers", ar: "ينفع طول اليوم: عروض الأسبوع" },
};

const START = 8;
const END = 23.5;

function clock(hour: number, lang: "en" | "ar") {
  const time = new Date(2026, 0, 1, Math.floor(hour), (hour % 1) * 60);
  return time.toLocaleTimeString(lang === "ar" ? "ar-EG" : "en-US", { hour: "numeric", minute: "2-digit" });
}

/** The sun follows the slider along an arc. At night it becomes the moon. */
function SkyHero() {
  const { t, lang, dir } = useShop();
  const [hour, setHour] = useState(9);
  const part = partAt(hour);
  const progress = (hour - START) / (END - START);
  const across = dir === "rtl" ? 1 - progress : progress;
  const sun = { "--x": across, "--y": Math.sin(progress * Math.PI) } as React.CSSProperties;

  return (
    <section className={s.sky} data-part={part.id}>
      <div className={s.sun} style={sun} aria-hidden />
      <div className={s.skyText}>
        <h1>{t(part.title)}</h1>
        <p>{t(part.line)}</p>
        <Link href={`${BASE}/products?time=${part.id}`} className={s.primary}>
          {t(part.shop)}
        </Link>
      </div>
      <div className={s.table}>
        <ul>
          {forMoment(part.id).slice(0, 5).map((product) => (
            <li key={product.slug}>
              <Link href={`${BASE}/products/${product.slug}`} className={s.plate}>
                <Photo product={product} eager sizes="(min-width: 64rem) 14rem, 40vw" />
              </Link>
            </li>
          ))}
        </ul>
        <label className={s.slider}>
          <span>{t(WORDS.slider)}</span>
          <output>{clock(hour, lang)}</output>
          <input
            type="range" min={START} max={END} step={0.5} value={hour}
            aria-valuetext={clock(hour, lang)}
            onChange={(event) => setHour(Number(event.target.value))}
          />
        </label>
      </div>
    </section>
  );
}

export default function Home() {
  const { t } = useShop();
  return (
    <>
      <SkyHero />
      {DAY.map((part) => (
        <section key={part.id} className={s.band} data-part={part.id}>
          <div className={s.bandHead}>
            <h2>{t(part.name)}</h2>
            <Link href={`${BASE}/products?time=${part.id}`}>{t(WORDS.see)}</Link>
          </div>
          <ul className={s.platesRow}>
            {forMoment(part.id).slice(2, 10).map((product) => <Plate key={product.slug} product={product} />)}
          </ul>
        </section>
      ))}
      <section className={s.band}>
        <div className={s.bandHead}><h2>{t(WORDS.offers)}</h2></div>
        <ul className={s.platesRow}>{onOffer().map((product) => <Plate key={product.slug} product={product} />)}</ul>
      </section>
    </>
  );
}
