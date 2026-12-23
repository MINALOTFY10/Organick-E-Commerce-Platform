"use client";

import Image from "next/image";
import { useShop } from "../../_shared/shop-provider";
import { MAKERS, type MakerId } from "../../boards/_shared/makers";
import { Ink } from "../_paper/ink";
import { tornStart } from "../_paper/torn";
import { unsplash } from "../_photos/photos";
import { STORIES, type Story } from "./stories";
import s from "./makers-wall.module.css";

const SAY = {
  title: { en: "Every bite has a name and an address", ar: "كل لقمة ليها اسم وعنوان" },
  inWrap: { en: "In your wrap", ar: "في لفتك" },
};

function Poster({ story, inWrap, seed }: { story: Story; inWrap: boolean; seed: number }) {
  const { t, copy } = useShop();
  const { name, place, craft } = MAKERS[story.maker];
  return (
    <li className={s.poster} data-tone={story.tone}>
      <div className={s.lift}><div className={s.sheet} style={{ clipPath: `polygon(${tornStart(seed)})` }}>
        <div className={s.inked} style={{ clipPath: `polygon(${tornStart(seed + 40, 5)})` }}><Ink className={s.print} sizes="(min-width: 60rem) 30vw, 80vw" /></div>
      </div></div>
      <div className={s.picture}>
        <span className={s.cut} data-shape={story.shape}>
          <Image loader={unsplash(story.photo)} src={story.photo.id} alt={t(craft)} fill sizes="(min-width: 60rem) 20vw, 70vw" style={{ filter: `brightness(${story.photo.light ?? 1})` }} />
        </span>
        {inWrap && <b className={s.sticker}>{t(SAY.inWrap)}</b>}
      </div>
      <h3>{t(name)}</h3>
      <p>{t(story.line)}</p>
      <p className={s.place}>{t(craft)}{copy.comma}{t(place)}</p>
    </li>
  );
}

/** Street posters pasted one over the other, one for each maker. The ones behind your wrap get a sticker. */
export function MakersWall({ mine }: { mine: MakerId[] }) {
  const { t } = useShop();
  return (
    <section className={s.wall}>
      <h2 id="makers">{t(SAY.title)}</h2>
      <ul tabIndex={0} aria-labelledby="makers">
        {STORIES.map((story, at) => <Poster key={story.maker} story={story} inWrap={mine.includes(story.maker)} seed={13 + at * 29} />)}
      </ul>
    </section>
  );
}
