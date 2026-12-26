"use client";

import { useTranslations } from "next-intl";
import { useRef } from "react";
import { useLang } from "@/lib/shop/use-lang";
import { useShop } from "@/components/shop/shop-provider";
import { useOrder } from "@/components/shop/use-order";
import { Scene } from "./scene";
import { useBanner } from "./use-banner";
import { WRAPS } from "./wraps";
import s from "./wrap-maker.module.css";

const SAY = {
  title: { en: "Breakfast, wrapped your way", ar: "لفة فطار على مزاجك" },
  wrap: { en: "Wrap it", ar: "لفّها" },
  seal: { en: "Enjoy your breakfast", ar: "بالهنا والشفا" },
  done: { en: "Wrapped, and in your order.", ar: "اتلفت، وبقت في طلبك." },
  another: { en: "Make another", ar: "واحدة كمان" },
  undo: { en: "Take it out", ar: "شيلها" },
};

/** The main banner. The three breakfasts are the headline: choose one and the photo changes, press the star and it is wrapped. */
export function WrapMaker() {
  const { wrap, choose, fold, ...banner } = useBanner();
  const { t, price, number } = useLang();
  const copy = useTranslations("shop");
  const { goods } = useShop(), { price: cost, soldOut } = goods[wrap.slug];
  const { quantityOf, setQuantity } = useOrder(), quantity = quantityOf(wrap.slug);
  // The shop can refuse it, or it can be taken out on another page. Then there is nothing in the paper
  const folded = banner.folded && quantity > 0;
  const star = useRef<HTMLButtonElement>(null);

  const takeItOut = () => {
    // This button goes away, so the keyboard moves to the star.
    star.current?.focus();
    setQuantity(wrap.slug, quantity - 1);
    fold(false);
  };

  const press = () => {
    if (!folded) setQuantity(wrap.slug, quantity + 1);
    fold(!folded);
  };

  return (
    <section className={s.maker} data-folded={folded || undefined}>
      <Scene chosen={wrap.id} />
      <div className={s.words}>
        <h1 id="wrap">{t(SAY.title)}</h1>
        <div className={s.list}>
          <div role="radiogroup" aria-labelledby="wrap" className={s.names} inert={folded}>
            {WRAPS.map((option) => (
              <label key={option.id}>
                <input type="radio" name="wrap" checked={option.id === wrap.id} onChange={() => choose(option.id)} />
                {t(option.name)} <small>{number(goods[option.slug].price)}</small>
              </label>
            ))}
          </div>
          {/* The price star becomes the seal. One button in both states, so the keyboard does not lose its place */}
          <button ref={star} type="button" className={s.star} disabled={soldOut && !folded} onClick={press}>
            <b>{folded ? t(SAY.seal) : soldOut ? copy("soldOut") : t(SAY.wrap)}</b> <span>{folded ? t(SAY.another) : price(cost)}</span>
          </button>
        </div>
        <div className={s.note}>
          <p role="status">{t(folded ? SAY.done : wrap.inside)}</p>
          {folded && <button type="button" onClick={takeItOut}>{t(SAY.undo)}</button>}
        </div>
      </div>
    </section>
  );
}
