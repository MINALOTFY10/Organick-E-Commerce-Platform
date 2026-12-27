"use client";

import { useState } from "react";
import { Ink } from "@/components/paper/ink";
import { scrap, tornDisc } from "@/components/paper/torn";
import type { Maker, MakerId } from "@/lib/shop/makers";
import { useLang } from "@/lib/shop/use-lang";
import { STORIES } from "../../_home/makers/stories";
import { SAY } from "../_parts/say";
import { AllFive } from "./all-five";
import { Answer } from "./answer";
import { Cairo } from "./cairo";
import s from "./makers-map.module.css";
import { North } from "./north";
import { PlaceName } from "./place-name";

const WORDS = {
  choose: { en: "Choose a maker on the map", ar: "اختار حد من على الخريطة" },
  credit: { en: "Map data from OpenStreetMap, Natural Earth and GSHHG", ar: "بيانات الخريطة من OpenStreetMap و Natural Earth و GSHHG" },
};
/** The paper of every place on the map. */
const EDGES = { "--round": tornDisc(37), "--food": tornDisc(83, 3), "--scrap": scrap(71) } as React.CSSProperties;

/** Where your breakfast comes from: the north of Egypt in torn paper. Choose a maker, and the road runs from there to the shop. */
export function MakersMap({ makers }: { makers: Record<MakerId, Maker> }) {
  const { t } = useLang();
  const [chosen, setChosen] = useState<MakerId>(STORIES[0].maker);
  const story = STORIES.find(({ maker }) => maker === chosen)!;
  return (
    <>
      <section className={s.map} data-ground="pink">
        <div className={s.north}><North chosen={chosen} /><Cairo chosen={chosen} /></div>
        <Ink className={s.grain} eager />
        <h1>{t(SAY.title)}</h1>
        <div className={s.north} role="radiogroup" aria-label={t(WORDS.choose)} style={EDGES}>
          {STORIES.map((one) => <PlaceName key={one.maker} story={one} maker={makers[one.maker]} chosen={one.maker === chosen} choose={setChosen} />)}
        </div>
        <Answer story={story} maker={makers[chosen]} />
        <a className={s.credit} href="https://www.openstreetmap.org/copyright">© {t(WORDS.credit)}</a>
      </section>
      <AllFive makers={makers} />
    </>
  );
}
