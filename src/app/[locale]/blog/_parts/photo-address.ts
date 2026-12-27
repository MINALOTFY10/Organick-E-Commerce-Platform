import { shopPhoto } from "@/lib/shop/food-photos";

/** An admin can write anything in the field of the photo. */
export const isWebAddress = (src: string) => URL.canParse(src) && /^https?:$/.test(new URL(src).protocol);

/** Unsplash and Cloudinary can make every size. A photo from another place stays as it is. */
export function inWidth(src: string, width: number): string {
  if (!isWebAddress(src)) return src;
  const url = new URL(src);
  if (url.hostname !== "images.unsplash.com") return shopPhoto({ src, width });
  // A height from the admin would change the shape of the photo
  url.searchParams.delete("h");
  for (const [name, value] of Object.entries({ w: width, q: 75, auto: "format" })) url.searchParams.set(name, String(value));
  return url.href;
}
