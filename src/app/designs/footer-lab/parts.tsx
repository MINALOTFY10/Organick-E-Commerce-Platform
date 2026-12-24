"use client";

/* THROWAWAY: what the three test footers share. */
import { useEffect, useRef, useState } from "react";
import { DELIVERY_FEE, MINIMUM_ORDER } from "../_shared/delivery";
import type { Text } from "../_shared/lang";
import { useShop } from "../_shared/shop-provider";
import { Ink } from "../home/_paper/ink";
import { tornTop } from "../home/_paper/torn";
import s from "./parts.module.css";

const EDGES = { "--sheet": tornTop(1.1, 59), "--ink": tornTop(1.1, 83, 0.9) } as React.CSSProperties;

const SAY = {
  pay: { en: "Pay with cash or card", ar: "ادفع كاش أو بالكارت" },
  demo: { en: "A portfolio project. Makers, food, prices and delivery times are examples.", ar: "مشروع تجريبي. أصحاب الأكل والأصناف والأسعار ومواعيد التوصيل أمثلة." },
  photos: { en: "Food photos: Unsplash.", ar: "صور الأكل: Unsplash." },
};

/** Waits with the movement until the footer is on the screen and its photos are there. Without JavaScript everything is already in its place. */
function useArrival() {
  const ref = useRef<HTMLElement>(null);
  const [waiting, setWaiting] = useState(false);
  useEffect(() => {
    const watch = new IntersectionObserver(([{ isIntersecting }]) => {
      if (!isIntersecting) return setWaiting(true);
      watch.disconnect();
      const photos = [...ref.current!.querySelectorAll("img")].map((photo) => { photo.loading = "eager"; photo.decoding = "sync"; return photo.decode().catch(() => {}); });
      void Promise.all(photos).then(() => setWaiting(false));
    }, { threshold: 0.4 });
    watch.observe(ref.current!);
    return () => watch.disconnect();
  }, []);
  return { ref, waiting };
}

/** The last sheet of paper, torn along its top and laid over the map, with the facts at its foot. */
export function Sheet({ className, brand, children }: { className: string; brand?: boolean; children: React.ReactNode }) {
  const { t, copy, price, lang } = useShop();
  const { ref, waiting } = useArrival();
  const [fee, least] = [price(DELIVERY_FEE), price(MINIMUM_ORDER)];
  return (
    <footer ref={ref} className={`${s.footer} ${className}`} style={EDGES} data-waiting={waiting || undefined}>
      <div className={s.lift}><div className={s.sheet}><Ink className={s.print} /></div></div>
      {children}
      <div className={s.facts}>
        {brand && <b className={s.brand}>{copy.brand}</b>}
        <p>{copy.hours}</p>
        <p>{lang === "ar" ? `التوصيل ${fee}، وأقل طلب ${least}` : `Delivery ${fee}, orders from ${least}`}</p>
        <p>{t(SAY.pay)}</p>
        <small>{t(SAY.demo)} {t(SAY.photos)}</small>
      </div>
    </footer>
  );
}

/** The star to press. It brings you back to the breakfasts at the top. */
export function StarToTop({ say, className }: { say: Text; className: string }) {
  const { t } = useShop();
  return <a href="#wrap" className={`${s.star} ${className}`}><b>{t(say)}</b></a>;
}
