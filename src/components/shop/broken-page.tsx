"use client";

import Image from "next/image";
import { useEffect, useRef, useTransition } from "react";
import { FoodEdge } from "@/components/paper/food-edge";
import type { Lang } from "@/lib/shop/lang";
import { unsplash } from "@/lib/shop/photos";
import { EGGS } from "./broken-eggs";
import s from "./broken-page.module.css";
import { LostSheet, starClass } from "./lost-sheet";

export const SAY = {
  title: { en: "Something broke", ar: "في\u00a0حاجة اتكسرت" },
  eggs: { en: "Only the eggs were meant to break. It was us, not you: please try again.", ar: "المفروض البيض بس هو اللي يتكسر. الغلط من عندنا، جرب تاني." },
  again: { en: "Try again", ar: "جرب تاني" },
  trying: { en: "Trying", ar: "بنجرب" },
};

/** What Next.js gives to a page that shows an error. Anything can be thrown, not only an Error. */
export interface BrokenProps { error: unknown; retry: () => void }

/** The visitor pressed the star. If the page breaks again, Next.js makes this page anew, and the keyboard has to go back to the star. */
let pressed = false;

/** For a page that broke: eggs that broke too. `children` is the link home, because each page has its own kind of link. */
export function BrokenPage({ error, retry, lang, children }: BrokenProps & { lang: Lang; children: React.ReactNode }) {
  const [trying, start] = useTransition();
  const star = useRef<HTMLButtonElement>(null);

  useEffect(() => console.error(error), [error]);
  useEffect(() => {
    if (pressed) star.current?.focus();
    pressed = false;
  }, []);

  const tryAgain = () => {
    pressed = true;
    start(retry);
  };

  return (
    <LostSheet
      className={s.broken}
      ink="pink"
      title={SAY.title[lang]}
      food={
        <div className={s.pan}>
          <FoodEdge id="broken-eggs" height={EGGS.height} path={EGGS.edge} />
          <Image loader={unsplash({})} src={EGGS.photo} alt="" width={1250} height={EGGS.height} sizes="(min-width: 60rem) 82vw, 172vw" loading="eager" draggable={false} style={{ clipPath: "url(#broken-eggs)" }} />
        </div>
      }
      star={<button ref={star} type="button" className={starClass} aria-busy={trying} onClick={tryAgain}><span>{SAY[trying ? "trying" : "again"][lang]}</span></button>}
    >
      <p role="alert">{SAY.eggs[lang]}</p>
      {children}
    </LostSheet>
  );
}
