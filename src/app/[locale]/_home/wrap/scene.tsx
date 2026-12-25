import Image from "next/image";
import { Ink } from "@/components/paper/ink";
import { tornAcross, tornDown } from "@/components/paper/torn";
import { unsplash } from "@/lib/shop/photos";
import { WRAPS, type Shot } from "./wraps";
import s from "./scene.module.css";

/** Every sheet has a white torn rim, and the ink starts a little further in. */
const EDGES = {
  "--sheet-down": `${tornDown(50, 36, 7)}, 100% 100%, 100% 0%`, "--ink-down": `${tornDown(50.9, 36.8, 31)}, 100% 100%, 100% 0%`,
  "--sheet-across": `${tornAcross(6, -6, 7)}, 100% 100%, 0% 100%`, "--ink-across": `${tornAcross(7.8, -4.4, 31)}, 100% 100%, 0% 100%`,
  "--flap-down": `${tornDown(55.5, 42, 97)}, 0% 100%, 0% 0%`, "--flap-ink-down": `${tornDown(54.7, 41.1, 53)}, 0% 100%, 0% 0%`,
  "--flap-across": `${tornAcross(12, 4, 97)}, 100% 0%, 0% 0%`, "--flap-ink-across": `${tornAcross(10.4, 2.4, 53)}, 100% 0%, 0% 0%`,
} as React.CSSProperties;

/** The photo. With `cut`, only the food in it, standing in exactly the same place: once for its shadow, once on top of everything. */
function Photo({ id, shot, on, cut }: { id: string; shot: Shot; on: boolean; cut?: "shadow" | "top" }) {
  const place = { "--width": shot.width, "--shift": shot.shift, "--x": shot.middle.x, "--y": shot.middle.y } as React.CSSProperties;
  return (
    <div className={cut ? `${s.food} ${s[cut]}` : s.photo} data-on={on || undefined} data-whole={shot.whole || undefined} style={place}>
      <Image loader={unsplash({})} src={shot.photo} alt="" width={1250} height={833} sizes={`(min-width: 60rem) ${shot.width}vw, 150vw`} loading="eager" draggable={false} style={cut ? { clipPath: `url(#food-${id})` } : undefined} />
    </div>
  );
}

/** One big photo, half covered by a torn sheet of printed paper. The food lies on top of the paper. Wrapped, a second sheet covers the photo. */
export function Scene({ chosen }: { chosen: string }) {
  return (
    <div className={s.scene} style={EDGES} aria-hidden>
      <svg width="0" height="0" className={s.outlines}>
        {WRAPS.map(({ id, shot }) => (
          <clipPath key={id} id={`food-${id}`} clipPathUnits="objectBoundingBox"><path transform="scale(.0008 .0012005)" d={shot.food} /></clipPath>
        ))}
      </svg>
      {WRAPS.map(({ id, shot }) => <Photo key={id} id={id} shot={shot} on={id === chosen} />)}
      <div className={s.lift}>
        <div className={s.sheet}>
          <Ink className={s.ink} eager />
          {/* Inside the sheet, so its shadow falls on the paper only */}
          {WRAPS.map(({ id, shot }) => <Photo key={id} id={id} shot={shot} on={id === chosen} cut="shadow" />)}
        </div>
      </div>
      {WRAPS.map(({ id, shot }) => <Photo key={id} id={id} shot={shot} on={id === chosen} cut="top" />)}
      <div className={`${s.lift} ${s.flap}`}>
        <div className={s.flapSheet}><Ink className={s.flapInk} eager /></div>
      </div>
    </div>
  );
}
