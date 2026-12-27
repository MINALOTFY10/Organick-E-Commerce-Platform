"use client";

import { ButtonLink } from "@/components/form/button";
import { Ink } from "@/components/paper/ink";
import { useLang } from "@/lib/shop/use-lang";
import type Blog from "@/types/blog";
import { SAY } from "../_parts/say";
import { Story } from "../_parts/story";
import { Older } from "./older";
import s from "./stories.module.css";

/** So many are big sheets. A reader who wants more finds it faster in a list. */
const BIG = 5;

/** The newspaper around the sandwich: the newest story first. */
export function Stories({ posts }: { posts: Blog[] }) {
  const { t } = useLang();
  const [newest, ...others] = posts, older = posts.slice(BIG);
  return (
    <>
      <div className={s.head} data-ground="blue" data-empty={posts.length === 0 || undefined}>
        <Ink className={s.ink} eager />
        <h1>{t(posts.length ? SAY.title : SAY.empty)}</h1>
        {posts.length === 0 && <><p>{t(SAY.emptyText)}</p><ButtonLink href="/products">{t(SAY.food)}</ButtonLink></>}
      </div>
      {newest && <div className={s.newest}><Story post={newest} at={0} star={t(SAY.read)} eager /></div>}
      {others.slice(0, BIG - 1).map((post, at) => <Story key={post.id} post={post} at={at + 1} />)}
      {older.length > 0 && <Older posts={older} />}
    </>
  );
}
