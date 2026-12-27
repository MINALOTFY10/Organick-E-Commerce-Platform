"use client";

import { ButtonLink } from "@/components/form/button";
import { Ink } from "@/components/paper/ink";
import { Laid } from "@/components/paper/laid";
import { formatDate, type Text } from "@/lib/shop/lang";
import { useLang } from "@/lib/shop/use-lang";
import s from "./small-print.module.css";

export interface SmallPrintPage { title: Text; about: Text; parts: { heading: Text; texts: Text[] }[] }

const WRITE: Text = { en: "Write to us", ar: "اكتبلنا" };
/** The day of the last change to one of the texts. */
const CHANGED = "2026-12-27", LAST: Text = { en: "Last change:", ar: "آخر تعديل:" };

/** A page that people should be able to read quickly: a giant title, short headings, and short texts beside them. */
export function SmallPrint({ page: { title, parts } }: { page: SmallPrintPage }) {
  const { t, lang } = useLang();
  return (
    <article>
      <div className={s.title}><Ink className={s.blue} eager /><h1>{t(title)}</h1></div>
      <Laid seed={37} lean={1}>
        <div className={s.sheet} data-ground="pink">
          <Ink className={s.pink} />
          {parts.map(({ heading, texts }) => (
            <section key={heading.en}><h2>{t(heading)}</h2><div>{texts.map((text) => <p key={text.en}>{t(text)}</p>)}</div></section>
          ))}
          <footer><ButtonLink href="/contact">{t(WRITE)}</ButtonLink><p>{t(LAST)} <time dateTime={CHANGED}>{formatDate(CHANGED, lang, true)}</time></p></footer>
        </div>
      </Laid>
    </article>
  );
}
