"use client";

import { MakerScene } from "./maker-scene";
import { type MakersProps, Sticker, TITLE_ID, TitleSheet, tone, TornSheet, Words } from "./maker-parts";
import { STORIES } from "./stories";
import s from "./break-out.module.css";

/** Five tall posters. The food breaks out of its photo and lies on the paper. */
export const BreakOut = ({ mine }: MakersProps) => (
  <section className={s.section}>
    <TitleSheet />
    <ul tabIndex={0} aria-labelledby={TITLE_ID}>
      {STORIES.map((story, at) => (
        <li key={story.maker} {...tone(story.tone)}>
          <TornSheet seed={13 + at * 29}><MakerScene story={story} shape="tall" seed={91 + at * 37} /></TornSheet>
          <Words story={story} className={s.words} />
          <Sticker maker={story.maker} show={mine.includes(story.maker)} className={s.sticker} />
        </li>
      ))}
    </ul>
  </section>
);
