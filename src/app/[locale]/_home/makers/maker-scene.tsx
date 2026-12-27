import Image from "next/image";
import type { MakerId } from "@/lib/shop/makers";
import { Ink } from "@/components/paper/ink";
import { tornBeside, tornOver } from "@/components/paper/torn";
import { unsplash } from "@/lib/shop/photos";
import { OUTLINES } from "./outlines";
import type { Story } from "./stories";
import s from "./maker-scene.module.css";

/** How high the whole photo is when it is 1250 wide. The outlines use the same size. */
const HEIGHTS: Record<MakerId, number> = { samir: 833, hoda: 1563, nagy: 833, warda: 830, farid: 1667 };

interface Place {
  /** Width of the photo, in percents of the scene. */
  wide: number;
  /** A point in the photo, and where that point stands in the scene. From 0 to 1. */
  from: [number, number];
  to: [number, number];
  /** Where the paper begins. */
  tear: number;
  slope: number;
}

/** The paper lies under the photo. */
const TALL: Record<MakerId, Place> = {
  samir: { wide: 212, from: [0.49, 0.925], to: [0.5, 0.575], tear: 0.475, slope: 3 },
  hoda: { wide: 178, from: [0.455, 0.6], to: [0.5, 0.52], tear: 0.38, slope: -5 },
  nagy: { wide: 194, from: [0.566, 0.93], to: [0.5, 0.62], tear: 0.5, slope: 3 },
  warda: { wide: 250, from: [0.6, 0.95], to: [0.5, 0.56], tear: 0.36, slope: 3 },
  farid: { wide: 215, from: [0.36, 0.82], to: [0.5, 0.61], tear: 0.51, slope: 4 },
};
/** The paper lies beside the photo. */
const WIDE: Record<MakerId, Place> = {
  samir: { wide: 132, from: [0.49, 0.645], to: [0.75, 0.6], tear: 0.52, slope: 5 },
  hoda: { wide: 100, from: [0.5, 0.48], to: [0.79, 0.52], tear: 0.47, slope: 5 },
  nagy: { wide: 122, from: [0.566, 0.57], to: [0.685, 0.53], tear: 0.5, slope: 4 },
  warda: { wide: 118, from: [0.48, 0.52], to: [0.51, 0.52], tear: 0.53, slope: 5 },
  farid: { wide: 118, from: [0.255, 0.755], to: [0.56, 0.6], tear: 0.55, slope: 5 },
};
/** The same as wide, for a poster that goes from side to side of the screen. */
const PAGE: Record<MakerId, Place> = {
  samir: { wide: 88, from: [0.49, 0.66], to: [0.715, 0.57], tear: 0.555, slope: 3 },
  hoda: { wide: 78, from: [0.5, 0.48], to: [0.74, 0.5], tear: 0.53, slope: 3 },
  nagy: { wide: 84, from: [0.52, 0.6], to: [0.7, 0.55], tear: 0.5, slope: 3 },
  warda: { wide: 100, from: [0.48, 0.52], to: [0.59, 0.5], tear: 0.54, slope: 3 },
  farid: { wide: 85, from: [0.255, 0.755], to: [0.55, 0.55], tear: 0.53, slope: 3 },
};
const SHAPES = {
  tall: { places: TALL, torn: tornOver, rim: 2.6, sizes: "(min-width: 60rem) 50vw, 200vw" },
  wide: { places: WIDE, torn: tornBeside, rim: 0.9, sizes: "80vw" },
  page: { places: PAGE, torn: tornBeside, rim: 0.5, sizes: "100vw" },
};

/** A height in the scene. A design whose foot lies under the next section says in --share how much of the scene is in sight. */
const inSight = (at: number) => `calc(${at} * var(--share, 1))`;

/** The photo, torn paper over it, and the food of the same photo on top of the paper. */
export function MakerScene({ story, shape, seed }: { story: Story; shape: keyof typeof SHAPES; seed: number }) {
  const { maker, photo } = story;
  const { places, torn, rim, sizes } = SHAPES[shape];
  const { wide, from, to, tear, slope } = places[maker];
  const height = HEIGHTS[maker], id = `food-${shape}-${maker}`;
  const outline = OUTLINES[shape !== "tall" && maker === "warda" ? "wardaSide" : maker];
  const place = { "--wide": wide, "--ratio": height / 1250, "--from-x": from[0], "--from-y": from[1], "--to-x": to[0], "--to-y": inSight(to[1]), "--tear": shape === "tall" ? inSight(tear) : tear } as React.CSSProperties;
  const picture = (food?: "shadow" | "top") => (
    <div className={`${s.photo} ${food === "shadow" ? s.shadow : ""}`}>
      <Image loader={unsplash({})} src={photo.id} alt="" width={1250} height={height} sizes={sizes} style={{ filter: `brightness(${photo.light ?? 1})`, clipPath: food && `url(#${id})` }} />
    </div>
  );
  return (
    <div className={s.scene} style={place} aria-hidden>
      <svg width="0" height="0"><clipPath id={id} clipPathUnits="objectBoundingBox"><path transform={`scale(.0008 ${1 / height})`} d={outline} /></clipPath></svg>
      {picture()}
      <div className={s.lift}><div className={s.white} style={{ clipPath: `polygon(${torn(slope, seed)})` }} /></div>
      <div className={s.paper} style={{ clipPath: `polygon(${torn(slope, seed + 40, rim)})` }}><Ink className={s.ink} />{picture("shadow")}</div>
      {picture("top")}
    </div>
  );
}
