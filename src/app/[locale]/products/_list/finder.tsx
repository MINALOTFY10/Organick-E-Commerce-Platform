import { X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useId, useRef } from "react";
import { cut } from "@/components/form/cut";
import { Ink } from "@/components/paper/ink";
import { OFFERS, isOffer, type Shelf, type Wish } from "@/lib/shop/shelf";
import { useLang } from "@/lib/shop/use-lang";
import { found, SAY } from "../_parts/say";
import s from "./finder.module.css";

interface FinderProps { shelf: Shelf; wish: Wish; count: number; onChange: (part: Wish) => void }

/** The line that you write on, in the giant letters of the shop, and the kinds of food as words. */
export function Finder({ shelf, wish, count, onChange }: FinderProps) {
  const { t, lang, number } = useLang();
  const copy = useTranslations("shop");
  const id = useId(), line = useRef<HTMLInputElement>(null);
  const kinds = [
    { slug: undefined, name: SAY.everything },
    ...(shelf.products.some(isOffer) ? [{ slug: OFFERS, name: SAY.offers }] : []),
    ...shelf.categories.filter(({ slug }) => shelf.products.some(({ category }) => category === slug)),
  ];
  const asked = Boolean(wish.words?.trim() || wish.category);

  return (
    <search className={s.finder}>
      <Ink className={s.blue} eager />
      <h1 className={s.hidden}>{copy("allFood")}</h1>
      <form className={s.sentence} style={cut("finder")} onSubmit={(event) => { event.preventDefault(); line.current?.blur(); }}>
        <label htmlFor={id}>{t(SAY.need)}</label>
        <span className={s.line}>
          {/* text and not search: a browser adds its own small cross to a search field */}
          <input ref={line} id={id} type="text" inputMode="search" enterKeyHint="search" autoComplete="off" autoCorrect="off" spellCheck={false} maxLength={60}
            value={wish.words} placeholder={t(SAY.something)} onChange={(event) => onChange({ words: event.target.value })} />
          {wish.words && <button type="button" aria-label={t(SAY.clear)} onClick={() => { onChange({ words: "" }); line.current?.focus(); }}><X aria-hidden /></button>}
        </span>
      </form>
      <div className={s.kinds} role="group" aria-label={t(SAY.kinds)}>
        {kinds.map(({ slug, name }) => (
          <button key={slug ?? "all"} type="button" aria-pressed={wish.category === slug} onClick={() => onChange({ category: slug })}><i aria-hidden />{t(name)}</button>
        ))}
        <button type="button" className={s.sort} aria-pressed={Boolean(wish.cheapFirst)} onClick={() => onChange({ cheapFirst: !wish.cheapFirst })}>{t(SAY.cheapFirst)}</button>
      </div>
      <p className={s.count} role="status">{asked && found(count, lang, number)}</p>
    </search>
  );
}
