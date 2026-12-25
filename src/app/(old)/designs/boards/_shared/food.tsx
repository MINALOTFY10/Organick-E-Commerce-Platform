import Image from "next/image";
import { findProduct } from "../../_shared/catalog";
import { trimmed } from "../../_shared/controls";
import type { Lang } from "../../_shared/lang";

/** Free photos of ready food. Each licence asks us to name the photographer. */
export const FREE_PHOTOS = {
  taameya: {
    src: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Tameya_Karoleen_Lindberg.jpg/960px-Tameya_Karoleen_Lindberg.jpg",
    page: "https://commons.wikimedia.org/wiki/File:Tameya_Karoleen_Lindberg.jpg",
    credit: "Losttraveller, CC BY-SA 3.0",
    alt: { en: "A plate of taameya", ar: "طبق طعمية" },
  },
};

export function Food({ id, lang, sizes, className }: { id: string; lang: Lang; sizes: string; className?: string }) {
  if (id in FREE_PHOTOS) {
    const photo = FREE_PHOTOS[id as keyof typeof FREE_PHOTOS];
    return <Image unoptimized src={photo.src} alt={photo.alt[lang]} width={960} height={566} className={className} />;
  }
  const product = findProduct(id);
  return product && <Image loader={trimmed} src={product.photo} alt={product.name[lang]} width={600} height={600} sizes={sizes} className={className} />;
}
