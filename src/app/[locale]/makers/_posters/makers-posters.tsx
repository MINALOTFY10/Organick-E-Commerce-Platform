"use client";

import { Ink } from "@/components/paper/ink";
import type { Maker, MakerId } from "@/lib/shop/makers";
import { useLang } from "@/lib/shop/use-lang";
import { STORIES } from "../../_home/makers/stories";
import { PosterLink } from "../_parts/maker-poster";
import { SAY } from "../_parts/say";
import s from "./makers-posters.module.css";

/** A wall of posters, each as wide as the screen. The paper changes sides from one to the next. */
export function MakersPosters({ makers }: { makers: Record<MakerId, Maker> }) {
  const { t } = useLang();
  return (
    <>
      <div className={s.title}><Ink className={s.pink} eager /><h1>{t(SAY.title)}</h1></div>
      <ul>
        {STORIES.map((story, at) => (
          <li key={story.maker}><PosterLink story={story} maker={makers[story.maker]} seed={29 + at * 17} lean={at % 2 ? 1 : -1} flip={at % 2 === 1} /></li>
        ))}
      </ul>
    </>
  );
}
