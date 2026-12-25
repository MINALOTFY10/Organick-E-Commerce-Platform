"use client";

import { useRef } from "react";
import { useLang } from "@/lib/shop/use-lang";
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
  const { wrap, folded, choose, fold } = useBanner();
  const { t, price, number } = useLang();
  const { addWrap, removeLastWrap } = useOrder();
  const star = useRef<HTMLButtonElement>(null);

  const takeItOut = () => {
    // This button goes away, so the keyboard moves to the star.
    star.current?.focus();
    removeLastWrap();
    fold(false);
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
                {t(option.name)} <small>{number(option.price)}</small>
              </label>
            ))}
          </div>
          {/* The price star becomes the seal. One button in both states, so the keyboard does not lose its place */}
          <button ref={star} type="button" className={s.star} onClick={() => { if (!folded) addWrap(wrap.price); fold(!folded); }}>
            <b>{t(folded ? SAY.seal : SAY.wrap)}</b> <span>{folded ? t(SAY.another) : price(wrap.price)}</span>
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
