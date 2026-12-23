"use client";

import Image from "next/image";
import { useState } from "react";
import { useShop } from "../_shared/shop-provider";
import { MAKERS, type MakerId } from "../boards/_shared/makers";
import { STORIES, type Story } from "../home/_makers/stories";
import { Ink } from "../home/_paper/ink";
import { scrap, tornStart, tornStrip } from "../home/_paper/torn";
import { unsplash } from "../home/_photos/photos";
import { CUTS } from "./cuts";
import s from "./lab.module.css";

const TITLE = { en: "Every bite has a name and an address", ar: "كل لقمة ليها اسم وعنوان" };
const IN_WRAP = { en: "In your wrap", ar: "في لفتك" };
const PHOTOS: Record<MakerId, { id: string; height: number }> = {
  samir: { id: "1786174045076-1cd880429ef1", height: 833 }, hoda: { id: "1633624609375-9be838cab08a", height: 1563 }, nagy: { id: "1632200823229-376320621350", height: 833 },
  warda: { id: "1642067958050-bfba120a57e2", height: 830 }, farid: { id: "1514936477380-5ea603b9a1ca", height: 1667 },
};
/** wide: photo width in percents of the poster. from: a point in the photo. to: where it stands in the poster. tear: where the paper begins. */
interface Place { wide: number; from: [number, number]; to: [number, number]; tear: number; slope: number }
const TALL: Record<MakerId, Place> = {
  samir: { wide: 212, from: [0.49, 0.925], to: [0.5, 0.61], tear: 0.5, slope: 3 },
  hoda: { wide: 178, from: [0.455, 0.6], to: [0.5, 0.52], tear: 0.38, slope: -5 },
  nagy: { wide: 214, from: [0.6, 0.93], to: [0.5, 0.62], tear: 0.5, slope: 3 },
  warda: { wide: 250, from: [0.6, 0.95], to: [0.5, 0.56], tear: 0.36, slope: 3 },
  farid: { wide: 215, from: [0.36, 0.82], to: [0.5, 0.61], tear: 0.51, slope: 4 },
};
const WIDE: Record<MakerId, Place> = {
  samir: { wide: 132, from: [0.49, 0.645], to: [0.75, 0.6], tear: 0.52, slope: 5 },
  hoda: { wide: 100, from: [0.5, 0.48], to: [0.79, 0.52], tear: 0.47, slope: 5 },
  nagy: { wide: 134, from: [0.56, 0.62], to: [0.7, 0.58], tear: 0.5, slope: 4 },
  warda: { wide: 118, from: [0.48, 0.52], to: [0.44, 0.52], tear: 0.5, slope: 5 },
  farid: { wide: 118, from: [0.255, 0.755], to: [0.47, 0.6], tear: 0.48, slope: 5 },
};

function tear(seed: number, slope: number, size: number) {
  let state = seed;
  const random = () => (state = (state * 16807) % 2147483647) / 2147483647 - 0.5;
  const [a, b] = [random() * 9, random() * 9];
  return Array.from({ length: 61 }, (_, i) => [(i / 60) * 100, slope - (slope * 2 * i) / 60 + size * (Math.sin(i / 7 + a) + 0.6 * Math.sin(i / 2.7 + b) + 0.9 * random())]);
}
const over = (seed: number, slope: number, rim = 0) => `polygon(${tear(seed, slope, 0.9).map(([x, y]) => `${x.toFixed(1)}% calc(var(--tear) * 100cqh + ${(y + rim).toFixed(2)}cqw)`).join(", ")}, 100% 100%, 0% 100%)`;
const beside = (seed: number, slope: number, rim = 0) => `polygon(${tear(seed, slope, 0.45).map(([y, x]) => `calc(var(--tear) * 100% + ${(x - rim).toFixed(2)}cqw) ${y.toFixed(1)}%`).join(", ")}, 0% 100%, 0% 0%)`;

/** The photo, the torn paper over it, and the food of the same photo on top of the paper. */
function Scene({ story, wide, seed }: { story: Story; wide?: boolean; seed: number }) {
  const { maker } = story, photo = PHOTOS[maker], at = (wide ? WIDE : TALL)[maker], id = `${wide ? "w" : "t"}-${maker}`;
  const shape = wide ? beside : over;
  const place = { "--w": at.wide, "--r": photo.height / 1250, "--fx": at.from[0], "--fy": at.from[1], "--px": at.to[0], "--py": at.to[1], "--tear": at.tear } as React.CSSProperties;
  const layer = (cut?: "shadow" | "top") => (
    <div className={`${s.photo} ${cut ? s[cut] : ""}`}>
      <Image loader={unsplash({})} src={photo.id} alt="" width={1250} height={photo.height} sizes={wide ? "80vw" : "(min-width: 60rem) 50vw, 200vw"} style={{ filter: `brightness(${story.photo.light ?? 1})`, clipPath: cut && `url(#${id})` }} />
    </div>
  );
  return (
    <div className={s.scene} data-wide={wide} style={place} aria-hidden>
      <svg width="0" height="0"><clipPath id={id} clipPathUnits="objectBoundingBox"><path transform={`scale(.0008 ${1 / photo.height})`} d={CUTS[wide && maker === "warda" ? "wardaSide" : maker]} /></clipPath></svg>
      {layer()}
      <div className={s.lift}><div className={s.white} style={{ clipPath: shape(seed, at.slope) }}><Ink className={s.print} /></div></div>
      <div className={s.lift}><div className={s.fill} style={{ clipPath: shape(seed + 40, at.slope, wide ? 0.9 : 2.6) }}><Ink className={s.print} />{layer("shadow")}</div></div>
      {layer("top")}
    </div>
  );
}

function Words({ story }: { story: Story }) {
  const { t, copy } = useShop();
  const { name, place, craft } = MAKERS[story.maker];
  return <div className={s.words}><h3>{t(name)}</h3><p>{t(story.line)}</p><p className={s.place}>{t(craft)}{copy.comma}{t(place)}</p></div>;
}
const Star = () => { const { t } = useShop(); return <b className={s.sticker}>{t(IN_WRAP)}</b>; };

function TitleStrip() {
  const { t } = useShop();
  return (
    <div className={s.title} style={{ "--sheet": tornStrip(0.7, 57) } as React.CSSProperties}>
      <div className={s.titleLift}><div className={s.strip} /></div><h2>{t(TITLE)}</h2>
    </div>
  );
}

/** A: the food breaks out of its photo and lies on the paper. */
export function BreakOut({ mine }: { mine: MakerId[] }) {
  return (
    <section className={s.a}>
      <TitleStrip />
      <ul>
        {STORIES.map((story, at) => (
          <li key={story.maker} className={s.tone} data-tone={story.tone}>
            <div className={s.edge}><div className={s.white} style={{ clipPath: `polygon(${tornStart(13 + at * 29)})` }} /></div>
            <div className={s.inner} style={{ clipPath: `polygon(${tornStart(53 + at * 29, 5)})` }}><Scene story={story} seed={91 + at * 37} /></div>
            <Words story={story} />
            {mine.includes(story.maker) && <Star />}
          </li>
        ))}
      </ul>
    </section>
  );
}

const spineEdge = (at: number) => `polygon(0% 0%, 100% 0%, ${tear(17 + at * 31, 2, 1).reverse().map(([x, y]) => `${x.toFixed(1)}% calc(100% - ${(8 + y).toFixed(1)}px)`).join(", ")})`;

/** B: one maker opens wide, the others are strips. */
export function Open({ mine }: { mine: MakerId[] }) {
  const { t } = useShop();
  const [open, setOpen] = useState<MakerId>("samir");
  return (
    <section className={s.b}>
      <TitleStrip />
      <ul>
        {STORIES.map((story, at) => (
          <li key={story.maker} className={s.tone} data-tone={story.tone} data-open={story.maker === open || undefined}>
            <div className={s.edge}><div className={s.white} style={{ clipPath: `polygon(${tornStart(13 + at * 29)})` }} /></div>
            <div className={s.inner} style={{ clipPath: `polygon(${tornStart(53 + at * 29, 5)})` }}>
              <div className={s.full} inert={story.maker !== open}>
                <div className={s.desk}><Scene story={story} wide seed={91 + at * 37} /></div>
                <div className={s.phone}><Scene story={story} seed={91 + at * 37} /></div>
                <Words story={story} />
              </div>
              <button type="button" className={s.closed} aria-expanded={story.maker === open} onClick={() => setOpen(story.maker)}>
                <Ink className={s.print} />
                <span className={s.peek} style={{ "--cut": spineEdge(at) } as React.CSSProperties}><Image loader={unsplash(story.photo)} src={story.photo.id} alt="" fill sizes="30rem" style={{ filter: `brightness(${story.photo.light ?? 1})` }} /></span>
                <span className={s.spine}>{t(MAKERS[story.maker].name)}</span>
              </button>
            </div>
            {mine.includes(story.maker) && story.maker === open && <Star />}
          </li>
        ))}
      </ul>
    </section>
  );
}

/** C: today's posters, bigger and pasted unevenly on a wall. */
export function Street({ mine }: { mine: MakerId[] }) {
  const { t } = useShop();
  return (
    <section className={s.c}>
      <Ink className={s.wall} />
      <h2>{t(TITLE)}</h2>
      <ul>
        {STORIES.map((story, at) => (
          <li key={story.maker} className={s.tone} data-tone={story.tone === "deep" ? "blue" : story.tone}>
            <div className={s.edge}><div className={s.white} style={{ clipPath: `polygon(${scrap(13 + at * 29)})` }}><div className={s.inset} style={{ clipPath: `polygon(${scrap(53 + at * 29)})` }}><Ink className={s.print} /></div></div></div>
            <div className={s.cut} data-shape={story.shape}><Image loader={unsplash(story.photo)} src={story.photo.id} alt="" fill sizes="(min-width: 60rem) 26vw, 90vw" style={{ filter: `brightness(${story.photo.light ?? 1})` }} /></div>
            <Words story={story} />
            {mine.includes(story.maker) && <Star />}
          </li>
        ))}
      </ul>
    </section>
  );
}
