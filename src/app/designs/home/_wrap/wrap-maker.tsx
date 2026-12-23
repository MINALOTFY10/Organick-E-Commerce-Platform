"use client";

import { useRef } from "react";
import { useShop } from "../../_shared/shop-provider";
import { useOrder } from "../_parts/order-provider";
import { Scene } from "./scene";
import { WRAPS, type Wrap } from "./wraps";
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
export function WrapMaker({ wrap, onChoose, folded, onFold }: {
  wrap: Wrap; onChoose: (wrap: Wrap) => void; folded: boolean; onFold: (folded: boolean) => void;
}) {
  const { t, price, number } = useShop();
  const { addWrap, removeLastWrap } = useOrder();
  const star = useRef<HTMLButtonElement>(null);

  const takeItOut = () => {
    // This button goes away, so the keyboard moves to the star.
    star.current?.focus();
    removeLastWrap();
    onFold(false);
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
                <input type="radio" name="wrap" checked={option.id === wrap.id} onChange={() => onChoose(option)} />
                {t(option.name)} <small>{number(option.price)}</small>
              </label>
            ))}
          </div>
          {/* The price star becomes the seal. One button in both states, so the keyboard does not lose its place */}
          <button ref={star} type="button" className={s.star} onClick={() => { if (!folded) addWrap(wrap.price); onFold(!folded); }}>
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
