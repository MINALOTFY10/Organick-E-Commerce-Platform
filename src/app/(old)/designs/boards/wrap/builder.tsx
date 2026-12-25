"use client";

import { useState } from "react";
import { formatPrice, type Lang, type Text } from "../../_shared/lang";
import { MAKERS } from "../_shared/makers";
import { CHOICES, SAY } from "./choices";
import { PrintedPaper, Stamp } from "./pattern";
import s from "./wrap.module.css";

const next = (index: number, count: number) => (index + 1) % count;

/** An open sheet with four folds. Tap a fold to change what goes in it; the order below is written as one sentence. */
export function WrapBuilder({ lang }: { lang: Lang }) {
  const [picks, setPicks] = useState(() => CHOICES.map(() => 0));
  const chosen = CHOICES.map((fold, index) => fold.options[picks[index]]);
  const total = chosen.reduce((sum, item) => sum + item.price, 0);
  const say = (text: Text) => text[lang];
  const inside = (text: Text) => say(text).toLowerCase();

  return (
    <section className={s.builder}>
      <h2>{say(SAY.build)}</h2>
      <div className={s.sheet}>
        <PrintedPaper id={`paper-corner-${lang}`} />
        {CHOICES.map((fold, index) => {
          const item = chosen[index];
          return (
            <button
              key={fold.id} type="button" className={s.fold}
              onClick={() => setPicks(picks.map((pick, at) => (at === index ? next(pick, fold.options.length) : pick)))}
            >
              <small>{say(fold.question)}</small>
              <strong>{say(item.short)}</strong>
              <span>{say(MAKERS[item.maker].name)}</span>
              <em>{say(SAY.change)}</em>
            </button>
          );
        })}
      </div>
      <div className={s.order}>
        <p aria-live="polite">{say(chosen[1].short)}{say(SAY.in)}{inside(chosen[0].short)}{say(SAY.with)}{inside(chosen[2].short)}{say(SAY.and)}{inside(chosen[3].short)}.</p>
        <Stamp name={say(MAKERS[chosen[1].maker].name)} place={say(MAKERS[chosen[1].maker].place)} lang={lang} />
        <button type="button">{say(SAY.order)} <b>{formatPrice(total, lang)}</b></button>
        <small>{say(SAY.at)}</small>
      </div>
    </section>
  );
}
