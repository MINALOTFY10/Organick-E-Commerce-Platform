"use client";

import { ArrowLeft } from "lucide-react";
import { Crates } from "@/components/shop/crates";
import { Ink } from "@/components/paper/ink";
import { Laid } from "@/components/paper/laid";
import { Link } from "@/i18n/navigation";
import type { ShelfProduct } from "@/lib/shop/shelf";
import { useLang } from "@/lib/shop/use-lang";
import type Blog from "@/types/blog";
import { PostPhoto } from "../_parts/post-photo";
import { personOf, put, SAY, sizeOf } from "../_parts/say";
import { Story } from "../_parts/story";
import { Block } from "./block";
import { partsOf } from "./parts-of";
import s from "./post.module.css";

/** The food fills the first screen with the title in it. Then the text, the food that it names, and the next post. */
export function Post({ post, food, next }: { post: Blog; food: ShelfProduct[]; next?: Blog }) {
  const { t, lang, date } = useLang();
  const person = personOf(post);
  const [{ blocks: first }, ...parts] = partsOf(post.sections);
  return (
    <>
      <article>
        <div className={s.scene}>
          <div className={s.photo}><PostPhoto src={post.heroImage} sizes="(min-width: 60rem) 100vw, 180vw" eager /></div>
          <div className={s.title}><h1 style={sizeOf(post.title, lang)} {...put(post.title, lang)} /></div>
        </div>
        <Laid seed={23} lean={-1}>
          <div className={s.sheet}>
            <Ink className={s.ink} />
            <div className={s.part}>
              <div className={s.intro}>
                <Link href="/blog" className={s.back}><ArrowLeft aria-hidden />{t(SAY.all)}</Link>
                <p className={s.about} {...put(post.subtitle, lang)} />
                <p>{person && `${t(SAY.by)} ${person} · `}<time dateTime={post.publishDate}>{date(post.publishDate)}</time></p>
              </div>
              <div className={s.text}>{first.map((block, at) => <Block key={block.id} block={block} seed={at + 5} />)}</div>
            </div>
            {parts.map(({ heading, blocks }, part) => (
              <section key={heading!.id} className={s.part}>
                <h2 style={sizeOf(heading!.content!, lang)} {...put(heading!.content!, lang)} />
                <div className={s.text}>{blocks.map((block, at) => <Block key={block.id} block={block} seed={part * 7 + at + 11} />)}</div>
              </section>
            ))}
          </div>
        </Laid>
      </article>
      {food.length > 0 && <Crates id="food" title={t(SAY.buy)} products={food} />}
      {next && <Story post={next} at={0} label={t(SAY.next)} />}
    </>
  );
}
