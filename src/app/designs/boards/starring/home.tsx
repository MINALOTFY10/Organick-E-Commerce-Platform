import { formatPrice, type Lang, type Text } from "../../_shared/lang";
import { Food } from "../_shared/food";
import { grocery, MAKERS, type Item, type MakerId } from "../_shared/makers";
import s from "./starring.module.css";

const SAY = {
  order: { en: "Order this breakfast", ar: "اطلب الفطار ده" },
  at: { en: "At your door in Dokki, 8:35", ar: "على بابك في الدقي ٨:٣٥" },
  starring: { en: "Starring", ar: "بطولة" },
  also: { en: "Also starring", ar: "وبالاشتراك مع" },
  add: { en: "Add", ar: "ضيف" },
} satisfies Record<string, Text>;

interface Film {
  title: Text;
  cast: { part: Text; maker: MakerId }[];
  photo: string;
  price: number;
  tone: "lemon" | "sky";
}

const FUL: Film = {
  title: { en: "Ful and Taameya", ar: "فول وطعمية" },
  cast: [
    { part: { en: "the beans", ar: "الفول" }, maker: "samir" },
    { part: { en: "the bread", ar: "العيش" }, maker: "hoda" },
    { part: { en: "the tomatoes", ar: "الطماطم" }, maker: "farid" },
  ],
  photo: "taameya", price: 75, tone: "lemon",
};
const EGGS: Film = {
  title: { en: "Eggs and Honey", ar: "بيض وعسل" },
  cast: [
    { part: { en: "the eggs", ar: "البيض" }, maker: "nagy" },
    { part: { en: "the honey", ar: "العسل" }, maker: "warda" },
    { part: { en: "the bread", ar: "العيش" }, maker: "hoda" },
  ],
  photo: "free-range-eggs", price: 90, tone: "sky",
};

const CREDITS: Item[] = [
  grocery("fresh-cow-milk", "nagy"), grocery("natural-yogurt", "nagy"), grocery("whole-wheat-bread", "hoda"), grocery("tomatoes", "farid"),
  grocery("cucumbers", "farid"), grocery("oranges", "farid"), grocery("forest-honey", "warda"), grocery("medjool-dates", "warda"),
];

/** A film poster: the makers' names first, then the food, then the title. */
function Poster({ film, lang }: { film: Film; lang: Lang }) {
  return (
    <article className={s.poster} data-tone={film.tone}>
      <div className={s.cast}>
        <p>{SAY.starring[lang]}</p>
        <ul>{film.cast.map(({ part, maker }) => <li key={maker}><strong>{MAKERS[maker].name[lang]}</strong> <span>{part[lang]}</span></li>)}</ul>
      </div>
      <div className={s.scene}><Food id={film.photo} lang={lang} sizes="(min-width: 64rem) 50rem, 100vw" /></div>
      <h2>{film.title[lang]}</h2>
      <div className={s.strip}>
        <p>{SAY.at[lang]}</p>
        <button type="button">{SAY.order[lang]} <b>{formatPrice(film.price, lang)}</b></button>
      </div>
    </article>
  );
}

export function Banner({ lang }: { lang: Lang }) {
  return <div className={s.root}><Poster film={FUL} lang={lang} /></div>;
}

/** Groceries as the closing credits of a film: item on one side, maker on the other. */
function Credits({ lang }: { lang: Lang }) {
  return (
    <section className={s.credits}>
      <h2>{SAY.also[lang]}</h2>
      <ul>
        {CREDITS.map((item) => (
          <li key={item.id}>
            <span>{item.name[lang]}<small>{formatPrice(item.price, lang)}</small></span>
            <strong>{MAKERS[item.maker].name[lang]}<small>{MAKERS[item.maker].place[lang]}</small></strong>
            <button type="button" aria-label={`${SAY.add[lang]}: ${item.name[lang]}`}>{SAY.add[lang]}</button>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Home({ lang }: { lang: Lang }) {
  return (
    <div className={s.root}>
      <p className={s.logo}><span lang="ar">أورجانيك</span><span lang="en">Organick</span></p>
      <div className={s.wall}>
        <Poster film={FUL} lang={lang} />
        <Poster film={EGGS} lang={lang} />
      </div>
      <Credits lang={lang} />
    </div>
  );
}
