import type { Lang } from "../../_shared/lang";
import { grocery, MAKERS } from "../_shared/makers";
import { WrapBuilder } from "./builder";
import { SAY } from "./choices";
import { PrintedItem } from "./printed-item";
import { PrintedPaper, Stamp } from "./pattern";
import s from "./wrap.module.css";

const LIST = [
  grocery("fresh-cow-milk", "nagy"), grocery("free-range-eggs", "nagy"), grocery("forest-honey", "warda"),
  grocery("whole-wheat-bread", "hoda"), grocery("tomatoes", "farid"), grocery("oranges", "farid"), grocery("natural-yogurt", "nagy"), grocery("medjool-dates", "warda"), grocery("cucumbers", "farid"),
];

export function Banner({ lang }: { lang: Lang }) {
  return (
    <div className={s.root}>
      <div className={s.banner}>
        <PrintedPaper id={`paper-banner-${lang}`} />
        <div className={s.label}>
          <h2>{SAY.title[lang]}</h2>
          <p>{SAY.promise[lang]}</p>
          <Stamp name={MAKERS.samir.name[lang]} place={MAKERS.samir.place[lang]} lang={lang} />
        </div>
      </div>
    </div>
  );
}

/** Groceries as running text printed across the paper. Every name is a button, and it gets a pink bar once you take it. */
function PrintedList({ lang }: { lang: Lang }) {
  return (
    <section className={s.list}>
      <h2>{SAY.labels[lang]}</h2>
      <ul>
        {LIST.map((item) => <PrintedItem key={item.id} item={item} lang={lang} />)}
      </ul>
    </section>
  );
}

export function Home({ lang }: { lang: Lang }) {
  return (
    <div className={s.root}>
      <header className={s.top}>
        <PrintedPaper id={`paper-top-${lang}`} />
        <p className={s.logo}><span lang="ar">أورجانيك</span><span lang="en">Organick</span></p>
      </header>
      <WrapBuilder lang={lang} />
      <PrintedList lang={lang} />
    </div>
  );
}
