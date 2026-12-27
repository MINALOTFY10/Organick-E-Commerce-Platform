import { Ink } from "@/components/paper/ink";
import { Laid } from "@/components/paper/laid";
import { SEAM, tornBeside, tornTop } from "@/components/paper/torn";
import { Link } from "@/i18n/navigation";
import { useLang } from "@/lib/shop/use-lang";
import type Blog from "@/types/blog";
import { PostPhoto } from "./post-photo";
import { put, sizeOf } from "./say";
import s from "./story.module.css";

interface StoryProps {
  post: Blog;
  /** Its place on the page. The colour of the paper and the side of the photo change from one to the next. */
  at: number;
  /** Stands above the title. */
  label?: string;
  /** Stands on the edge of the photo. */
  star?: string;
  eager?: boolean;
}

/** How much of a wide screen the paper takes, in hundredths. Not every sheet is torn at the same place. */
const PAPER = [49, 45, 53];

/** The paper over the photo: on a phone over its foot, on a wide screen beside it. */
const edges = (seed: number, rim = 0) => ({ "--over": `polygon(${tornTop(SEAM.lean, seed, rim)})`, "--beside": `polygon(${tornBeside(3, seed, rim)})` }) as React.CSSProperties;

/** One post as a big torn sheet: its food, and its title in giant letters. All of it is the link. */
export function Story({ post, at, label, star, eager }: StoryProps) {
  const { lang, date } = useLang(), seed = at * 17 + 31;
  const { children: title, ...tongue } = put(post.title, lang);
  return (
    <Laid seed={seed} lean={at % 2 ? 1 : -1}>
      <article className={s.story} style={{ "--paper": PAPER[at % PAPER.length] } as React.CSSProperties} data-ink={at % 2 ? "blue" : "pink"} data-turned={at % 2 === 1 || undefined}>
        <div className={s.photo}><PostPhoto src={post.heroImage} sizes="(min-width: 60rem) 66vw, 125vw" eager={eager} /></div>
        <div className={s.paper} aria-hidden>
          <div className={s.lift}><div className={s.white} style={edges(seed + 3)} /></div>
          <div className={s.sheet} style={edges(seed + 9, SEAM.rim)}><Ink className={s.ink} sizes="(min-width: 60rem) 50vw, 100vw" /></div>
        </div>
        <div className={s.words}>
          {label && <p className={s.label}>{label}</p>}
          <h2 style={sizeOf(post.title, lang)} {...tongue}><Link href={`/blog/${post.slug}`}>{title}</Link></h2>
          <p className={s.about} {...put(post.subtitle, lang)} />
          <time dateTime={post.publishDate}>{date(post.publishDate)}</time>
        </div>
        {star && <div className={s.star} aria-hidden><span>{star}</span></div>}
      </article>
    </Laid>
  );
}
