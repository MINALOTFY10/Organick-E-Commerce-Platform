"use client";

import { useState } from "react";
import { formatPrice, type Lang } from "../../_shared/lang";
import { Food } from "../_shared/food";
import { MAKERS, type Item } from "../_shared/makers";
import s from "./wrap.module.css";

/** One food in the running text: picture, name, maker and price in a single line of print. */
export function PrintedItem({ item, lang }: { item: Item; lang: Lang }) {
  const [taken, setTaken] = useState(false);
  return (
    <li>
      <button type="button" className={s.item} aria-pressed={taken} onClick={() => setTaken(!taken)}>
        <Food id={item.id} lang={lang} sizes="7rem" />
        <strong>{item.name[lang]}</strong>
        <small><b>{formatPrice(item.price, lang)}</b>{MAKERS[item.maker].name[lang]}</small>
      </button>
    </li>
  );
}
