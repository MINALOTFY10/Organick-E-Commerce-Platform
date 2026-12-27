import { Ink } from "@/components/paper/ink";
import { Laid } from "@/components/paper/laid";
import { Link } from "@/i18n/navigation";
import { useLang } from "@/lib/shop/use-lang";
import type Blog from "@/types/blog";
import { put, SAY } from "../_parts/say";
import s from "./older.module.css";

/** The older posts, as lines on the order slip. */
export function Older({ posts }: { posts: Blog[] }) {
  const { t, lang, date } = useLang();
  return (
    <Laid seed={97} lean={1}>
      <section className={s.older} aria-labelledby="older">
        <Ink className={s.ink} />
        <h2 id="older">{t(SAY.older)}</h2>
        <ul>
          {posts.map((post) => (
            <li key={post.id}>
              <h3><Link href={`/blog/${post.slug}`} {...put(post.title, lang)} /></h3>
              <time dateTime={post.publishDate}>{date(post.publishDate)}</time>
            </li>
          ))}
        </ul>
      </section>
    </Laid>
  );
}
