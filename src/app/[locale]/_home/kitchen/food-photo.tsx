import Image from "next/image";
import { unsplash } from "@/lib/shop/photos";
import { foodOf, type FoodSlug } from "./foods";
import s from "./food-photo.module.css";

/** How a photo stands in its frame: the point `x`, `y` of the photo stands at `at` in the frame (0 to 1). 1 fills the frame, more moves closer. */
export interface View { zoom?: number; x: number; y: number; at: [number, number] }

export function viewOf(slug: FoodSlug, { zoom = 1, x, y, at }: View): React.CSSProperties {
  const { height } = foodOf(slug);
  return { "--ratio": 1250 / height, "--zoom": zoom, "--x": x / 1250, "--y": y / height, "--at-x": at[0], "--at-y": at[1] } as React.CSSProperties;
}

interface FoodPhotoProps {
  slug: FoodSlug;
  sizes: string;
  /** Mirrors the photo. Places in it are then counted from the other side. */
  flip?: boolean;
  /** Draws only this food, to lie over the paper or in front of a word. */
  front?: readonly string[];
}

/** The photo of one product. It always covers its frame, which needs `container-type: size` and the numbers of `viewOf`. */
export function FoodPhoto({ slug, sizes, flip, front }: FoodPhotoProps) {
  const { photo, height, shapes } = foodOf(slug), clip = `kitchen-${slug}`;
  return (
    <div className={`${s.photo} ${front ? s.front : ""}`} data-flip={flip || undefined}>
      {front && (
        <svg width="0" height="0" aria-hidden>
          <clipPath id={clip} clipPathUnits="objectBoundingBox">{front.map((name) => <path key={name} transform={`scale(.0008 ${1 / height})`} d={shapes[name]} />)}</clipPath>
        </svg>
      )}
      <Image loader={unsplash(photo)} src={photo.id} alt="" width={1250} height={height} sizes={sizes} draggable={false} style={{ clipPath: front && `url(#${clip})` }} />
    </div>
  );
}
