import { useTranslations } from "next-intl";
import Image from "next/image";
import { Fragment } from "react";
import { ButtonLink } from "@/components/form/button";
import { Ink } from "@/components/paper/ink";
import { SEAM, SHEET_RIM, tornSheet, tornTop } from "@/components/paper/torn";
import type { Maker } from "@/lib/shop/makers";
import { unsplash } from "@/lib/shop/photos";
import { linesOf } from "@/components/shop/giant-name";
import { useLang } from "@/lib/shop/use-lang";
import type { Story } from "../../_home/makers/stories";
import s from "./answer.module.css";
import { BIG } from "./food";

const MEET = { en: "Come in", ar: "اتفضل" };
const EDGES = { "--sheet": tornSheet(29), "--photo": tornSheet(53, SHEET_RIM) } as React.CSSProperties;
const UNDER = { "--under": tornTop(SEAM.lean, 19), "--ink": tornTop(SEAM.lean, 43, SEAM.rim) } as React.CSSProperties;

/** The chosen maker: the food in a big torn photo, the name in giant letters, and the way to the page of this maker. */
export function Answer({ story: { maker: id, photo, line }, maker: { name, place, craft } }: { story: Story; maker: Maker }) {
  const { t } = useLang();
  const copy = useTranslations("shop");
  const lines = linesOf(t(name), 9);
  return (
    <div className={s.answer} style={{ "--letters": Math.max(...lines.map(({ length }) => length)) } as React.CSSProperties} aria-live="polite">
      <div className={s.lift} style={UNDER}><div className={s.under} /><Ink className={s.ink} /></div>
      <article key={id}>
        <div className={s.photo} style={EDGES}>
          <div className={s.white} />
          <div className={s.food}><Image loader={unsplash({ cut: BIG[id] })} src={photo.id} alt="" fill sizes="(min-width: 60rem) 28vw, 92vw" style={{ filter: `brightness(${photo.light ?? 1})` }} /></div>
        </div>
        <div className={s.words}>
          <h2>{lines.map((words, at) => <Fragment key={words}>{at > 0 && " "}<span>{words}</span></Fragment>)}</h2>
          <p>{t(line)}</p>
          <p className={s.place}>{t(craft)}{copy("comma")}{t(place)}</p>
          <ButtonLink href={`/makers/${id}`}>{t(MEET)}</ButtonLink>
        </div>
      </article>
    </div>
  );
}
