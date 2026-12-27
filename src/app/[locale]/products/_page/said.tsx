import type { Mine } from "@/lib/shop/mine";
import type { Said as SaidData } from "@/lib/shop/said";
import type { ShelfProduct } from "@/lib/shop/shelf";
import { useLang } from "@/lib/shop/use-lang";
import { people, SAY, wordFor } from "../_parts/say";
import { MyWords } from "./my-words";
import s from "./said.module.css";

interface SaidProps { product: ShelfProduct & { id: string }; said: SaidData; mine: Mine | undefined; change: (part: Partial<Mine>) => void }

/** What people say about the food, and the place to say it too. */
export function Said({ product, said: { average, count, reviews }, mine, change }: SaidProps) {
  const { t, lang, number, date } = useLang();
  return (
    <section id="say" className={s.said} aria-labelledby="said">
      <div className={s.head}>
        <h2 id="said">{t(SAY.said)}</h2>
        {count > 0 && <p className={s.average}><b>{number(Math.round(average * 10) / 10)}</b> <span>{people(count, lang, number)}</span></p>}
        {reviews.length === 0 && !mine?.review && <p>{t(SAY.nobody)}</p>}
        {mine && <MyWords product={product} mine={mine} change={change} />}
      </div>
      {reviews.length > 0 && (
        <ul className={s.words}>
          {reviews.map(({ id, name, rating, comment, at }) => (
            <li key={id}>
              <h3>{t(wordFor(rating))}</h3>
              <blockquote dir="auto">{comment}</blockquote>
              <p><bdi>{name}</bdi> · {date(at)}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
