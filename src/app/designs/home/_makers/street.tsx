"use client";

import { Ink } from "../_paper/ink";
import { scrap } from "../_paper/torn";
import { Closeup, type MakersProps, Sticker, Title, TITLE_ID, tone, Words } from "./maker-parts";
import { STORIES } from "./stories";
import s from "./street.module.css";

/** Posters pasted unevenly on a dark wall. Each photo is cut in the shape of the maker's own work. */
export const Street = ({ mine }: MakersProps) => (
  <section className={s.wall}>
    <Ink className={s.paint} />
    <Title className={s.title} />
    <ul tabIndex={0} aria-labelledby={TITLE_ID}>
      {STORIES.map((story, at) => (
        // Dark blue would disappear on the wall
        <li key={story.maker} {...tone(story.tone === "deep" ? "blue" : story.tone)}>
          <div className={s.lift}>
            <div className={s.white} style={{ clipPath: `polygon(${scrap(13 + at * 29)})` }}>
              <div className={s.paper} style={{ clipPath: `polygon(${scrap(53 + at * 29)})` }}><Ink className={s.ink} sizes="(min-width: 60rem) 30vw, 80vw" /></div>
            </div>
          </div>
          <div className={s.cut} data-shape={story.shape}><Closeup story={story} sizes="(min-width: 60rem) 26vw, 90vw" /></div>
          <Words story={story} className={s.words} />
          <Sticker maker={story.maker} show={mine.includes(story.maker)} className={s.sticker} />
        </li>
      ))}
    </ul>
  </section>
);
