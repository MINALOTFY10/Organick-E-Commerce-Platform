import { Ink } from "@/components/paper/ink";
import { SHEET_RIM, tornSheet } from "@/components/paper/torn";
import { useLang } from "@/lib/shop/use-lang";
import type { Written } from "@/types/blog-section";
import type BlogSection from "@/types/blog-section";
import { put } from "../_parts/say";
import s from "./block.module.css";

/** A longer quote is text to read, not a poster. */
const SHORT = 110;

/** A torn note, like one that somebody left in the kitchen. */
function Note({ words, seed }: { words: Written; seed: number }) {
  const { lang } = useLang();
  return (
    <blockquote className={s.note} data-short={words.en.length <= SHORT || undefined}>
      <div className={s.lift}><div className={s.sheet} style={{ clipPath: `polygon(${tornSheet(seed)})` }} /></div>
      <div className={s.sheet} style={{ clipPath: `polygon(${tornSheet(seed + 28, SHEET_RIM)})` }}><Ink className={s.ink} sizes="(min-width: 60rem) 50vw, 100vw" /></div>
      <p {...put(words, lang)} />
    </blockquote>
  );
}

/** One piece of the text of a post. Its words are only words: React never reads them as HTML. */
export function Block({ block: { type, content, items }, seed }: { block: BlogSection; seed: number }) {
  const { lang } = useLang();
  const lines = items.map((item, at) => <li key={at}><span {...put(item, lang)} /></li>);
  if (type === "ORDERED_LIST") return <ol className={s.steps}>{lines}</ol>;
  if (type === "LIST") return <ul className={s.points}>{lines}</ul>;
  if (!content) return null;
  return type === "QUOTE" ? <Note words={content} seed={seed} /> : <p {...put(content, lang)} />;
}
