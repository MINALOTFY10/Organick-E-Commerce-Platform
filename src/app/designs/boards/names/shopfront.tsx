import { formatPrice, type Lang, type Text } from "../../_shared/lang";
import { Food } from "../_shared/food";
import { MAKERS, type Item, type MakerId } from "../_shared/makers";
import s from "./names.module.css";

export type Paint = "butter" | "teal" | "oxblood" | "white";

const ADD: Text = { en: "Add", ar: "ضيف" };

/** One maker, one shop: the name over the door in two languages, food in the window, and a panelled door where each panel is one thing you can buy. */
export function Shopfront({ maker, paint, photo, goods, lang, lead = false }: {
  maker: MakerId; paint: Paint; photo: string; goods: Item[]; lang: Lang; lead?: boolean;
}) {
  const { name, place, craft } = MAKERS[maker];
  const other: Lang = lang === "ar" ? "en" : "ar";
  return (
    <article className={s.shop} data-paint={paint} data-lead={lead || undefined}>
      <h2 className={s.sign}>{name[lang]}</h2>
      <p className={s.band}><span>{place[lang]}</span><span lang={other} dir="auto">{name[other]}</span></p>
      <div className={s.front}>
        <div className={s.window}><p>{craft[lang]}</p><Food id={photo} lang={lang} sizes="(min-width: 64rem) 40rem, 100vw" /></div>
        <ul className={s.door}>
          {goods.map((item) => (
            <li key={item.id}>
              <button type="button" aria-label={`${ADD[lang]}: ${item.name[lang]}, ${formatPrice(item.price, lang)}`}>
                <span>{item.name[lang]}</span>
                <b>{formatPrice(item.price, lang)} <i aria-hidden>+</i></b>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
