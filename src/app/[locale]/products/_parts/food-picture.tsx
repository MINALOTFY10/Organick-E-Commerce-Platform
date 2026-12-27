import Image from "next/image";
import { Ink } from "@/components/paper/ink";
import { photoOf, shopPhoto } from "@/lib/shop/food-photos";
import { unsplash } from "@/lib/shop/photos";
import type { ShelfProduct } from "@/lib/shop/shelf";
import s from "./food-picture.module.css";

/** Width and height of the frame, in hundredths of the screen's width. */
export interface Frame { phone: [number, number]; wide: [number, number] }

/** The photo fills its frame, so a wide photo in a high frame is wider than the frame. */
function sizesOf([width, height]: [number, number], { phone, wide }: Frame) {
  const at = (frame: [number, number]) => Math.ceil(Math.max(frame[0], (frame[1] * width) / height));
  return `(min-width: 60rem) ${at(wide)}vw, ${at(phone)}vw`;
}

/** The shop's own photo: one thing in the middle, with its name printed on it. Other letters must stay off it. */
export const isPrint = (product: ShelfProduct) => !photoOf(product) && Boolean(product.image);

/** Light letters do not show on a light photo. */
export const isPale = (product: ShelfProduct) => photoOf(product)?.pale ?? !photoOf(product);

/** The same for a name that stands at the foot of the photo. */
export const isPaleAtFoot = (product: ShelfProduct) => isPale(product) && !photoOf(product)?.busyFoot;

/** The photo of a product, in a frame with a position and its own layer. The name is always next to it, so a screen reader does not need it. */
export function FoodPicture({ product, frame, eager }: { product: ShelfProduct; frame: Frame; eager?: boolean }) {
  const photo = photoOf(product), loading = eager ? "eager" : "lazy";
  if (photo) {
    const [x, y] = photo.middle;
    return <Image loader={unsplash(photo)} src={photo.id} alt="" fill sizes={sizesOf(photo.size, frame)} loading={loading} className={s.photo} style={{ objectPosition: `${x}% ${y}%` }} draggable={false} />;
  }
  // The shop's own photo has a white ground. On our paper it looks printed
  return (
    <>
      <Ink className={s.paper} />
      {product.image && <Image loader={shopPhoto} src={product.image} alt="" fill sizes={sizesOf([1, 1], frame)} loading={loading} className={s.print} draggable={false} />}
    </>
  );
}
