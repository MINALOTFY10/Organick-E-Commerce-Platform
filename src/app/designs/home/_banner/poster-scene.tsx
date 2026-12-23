import Image from "next/image";
import { Ink } from "../_paper/ink";
import { ripped, tornStrip } from "../_paper/torn";
import { unsplash } from "../_photos/photos";
import type { Poster } from "./posters";
import s from "./poster-scene.module.css";

const WIDE = ripped({ x: 70, y: 48, width: 48, height: 70 }, 23), SMALL = ripped({ x: 50, y: 28, width: 78, height: 34 }, 23);

/** Every sheet has a white torn rim, and the ink starts a little further in. */
const EDGES = {
  strip: { "--sheet": tornStrip(1.8, 41), "--ink": tornStrip(1.8, 67, 1), "--sheet-small": tornStrip(3, 41), "--ink-small": tornStrip(3, 67, 2) },
  ripped: {
    "--sheet": WIDE.sheet, "--ink": WIDE.ink, "--sheet-small": SMALL.sheet, "--ink-small": SMALL.ink,
    "--flap-1": WIDE.flap(0.53, 0.68, 7), "--flap-2": WIDE.flap(0.81, 0.96, 6.5), "--flap-3": WIDE.flap(0.06, 0.19, 5),
    "--flap-small-1": SMALL.flap(0.53, 0.68, 11), "--flap-small-2": SMALL.flap(0.81, 0.96, 10), "--flap-small-3": SMALL.flap(0.06, 0.19, 8),
  },
} as Record<Poster["paper"], React.CSSProperties>;

function Photo({ poster, cut }: { poster: Poster; cut?: "shadow" | "top" }) {
  return (
    <div className={cut ? `${s.photo} ${s[cut]}` : s.photo}>
      <Image loader={unsplash({})} src={poster.photo} alt="" width={1250} height={poster.height} sizes="(min-width: 60rem) 100vw, 170vw" draggable={false} style={cut && { clipPath: `url(#food-${poster.slug})` }} />
    </div>
  );
}

/** A photo under paper, with the food on top: once inside the paper for its shadow, once above it. Same place each time, so it always fits. */
export function PosterScene({ poster }: { poster: Poster }) {
  return (
    <div className={s.scene} data-paper={poster.paper} style={EDGES[poster.paper]} aria-hidden>
      <svg width="0" height="0" className={s.outline}>
        <clipPath id={`food-${poster.slug}`} clipPathUnits="objectBoundingBox"><path transform={`scale(.0008 ${1 / poster.height})`} d={poster.food} /></clipPath>
      </svg>
      <Photo poster={poster} />
      <div className={s.lift}>
        <div className={s.sheet}>
          <Ink className={s.print} />
          <Photo poster={poster} cut="shadow" />
        </div>
      </div>
      {poster.paper === "ripped" && [1, 2, 3].map((flap) => <div key={flap} className={s.lift}><Ink className={`${s.flap} ${s[`flap${flap}`]}`} /></div>)}
      <Photo poster={poster} cut="top" />
    </div>
  );
}
