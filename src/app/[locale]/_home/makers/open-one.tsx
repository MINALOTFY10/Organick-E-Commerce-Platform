"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { useLang } from "@/lib/shop/use-lang";
import type { MakerId } from "@/lib/shop/makers";
import { Ink } from "@/components/paper/ink";
import { SEAM, tornFoot, tornTop } from "@/components/paper/torn";
import { useShop } from "@/components/shop/shop-provider";
import { MakerScene } from "./maker-scene";
import { Closeup, type MakersProps, Sticker, TitleSheet, tone, TornSheet, Words } from "./maker-parts";
import { STORIES } from "./stories";
import s from "./open-one.module.css";

/** On a phone the strips are stacked. Each one is torn along its top and lies over the one before it. The tears lean to one side and then to the other. */
const rowEdges = (at: number) => {
  const lean = at % 2 ? 0.4 : -0.4;
  return { "--row-sheet": tornTop(lean, 53 + at * 13), "--row-ink": tornTop(lean, 77 + at * 13, SEAM.rim) } as React.CSSProperties;
};

/** One maker opens wide, the others are strips. Press a strip to open it. */
export function OpenOne({ mine }: MakersProps) {
  const { t } = useLang();
  const { makers } = useShop();
  const [open, setOpen] = useState<MakerId>(STORIES[0].maker);
  const pressed = useRef<{ strip: HTMLElement; top: number }>(null);

  // On a phone the strips are stacked. When a tall one above closes, keep the pressed one under the finger.
  useLayoutEffect(() => {
    if (!pressed.current) return;
    const { strip, top } = pressed.current;
    pressed.current = null;
    window.scrollBy({ top: strip.getBoundingClientRect().top - top, behavior: "instant" });
  }, [open]);

  return (
    <section className={s.section}>
      <TitleSheet />
      <ul>
        {STORIES.map((story, at) => {
          const isOpen = story.maker === open, id = `maker-${story.maker}`, seed = 91 + at * 37;
          const press = (event: React.MouseEvent<HTMLElement>) => {
            pressed.current = { strip: event.currentTarget, top: event.currentTarget.getBoundingClientRect().top };
            setOpen(story.maker);
          };
          return (
            <li key={story.maker} {...tone(story.tone)} data-open={isOpen || undefined} style={rowEdges(at)}>
              <TornSheet seed={13 + at * 29}>
                <div id={id} className={s.poster} inert={!isOpen}>
                  <div className={s.wide}><MakerScene story={story} shape="wide" seed={seed} /></div>
                  <div className={s.tall}><MakerScene story={story} shape="tall" seed={seed} /></div>
                  <Words story={story} className={s.words} />
                </div>
                <button type="button" className={s.strip} aria-expanded={isOpen} aria-disabled={isOpen} aria-controls={id} onClick={press}>
                  <Ink className={s.ink} sizes="(min-width: 60rem) 20vw, 100vw" />
                  <span className={s.peek} style={{ "--foot": `polygon(${tornFoot(17 + at * 31)})` } as React.CSSProperties}><Closeup story={story} sizes="30rem" /></span>
                  <span className={s.name}>{t(makers[story.maker].name)}</span>
                </button>
              </TornSheet>
              <Sticker maker={story.maker} show={isOpen && mine.includes(story.maker)} className={s.sticker} />
            </li>
          );
        })}
      </ul>
    </section>
  );
}
