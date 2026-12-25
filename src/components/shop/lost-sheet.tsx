import { Ink } from "@/components/paper/ink";
import type { Text } from "@/lib/shop/lang";
import s from "./lost-sheet.module.css";

export const HOME: Text = { en: "Back to\u00a0the shop", ar: "ارجع للمحل" };

/** For what a page puts in: the star is what to do first, the link is the other way out, and small is for a second sentence. */
export const starClass = s.star, linkClass = s.link, smallClass = s.small;

interface LostSheetProps {
  /** Sets the sizes of the title: --title and --title-ar for a phone, --title-wide and --title-wide-ar for a wide screen. */
  className: string;
  ink: "deep" | "pink";
  /** Every word gets its own line, here and on the star. A no-break space keeps two of them together. */
  title: string;
  /** The sentences under the title. */
  children: React.ReactNode;
  /** Something round to eat. It fills a square box. */
  food: React.ReactNode;
  star: React.ReactNode;
}

/**
 * The only sheet of a page that has nothing to show: giant words, something to eat, and a way out.
 * It knows nothing about the order or the language, because those may be what broke.
 */
export const LostSheet = ({ className, ink, title, children, food, star }: LostSheetProps) => (
  <section className={`${s.lost} ${className}`} data-ink={ink}>
    <Ink className={s.paper} eager />
    <div className={s.words}>
      <h1>{title}</h1>
      {children}
    </div>
    <div className={s.plate}>
      <div className={s.food} aria-hidden>{food}</div>
      {star}
    </div>
  </section>
);
