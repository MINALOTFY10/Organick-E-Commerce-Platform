/** What search engines read about a product: https://developers.google.com/search/docs/appearance/structured-data/product */

import { photoOf, shopPhoto } from "@/lib/shop/food-photos";
import type { Lang } from "@/lib/shop/lang";
import { unsplash } from "@/lib/shop/photos";
import type { Said } from "@/lib/shop/said";
import type { ShelfProduct } from "@/lib/shop/shelf";
import { SITE } from "@/lib/site";

/** Wide enough for a search engine and for a message with the link. */
const WIDTH = 1200;

export function pictureOf(product: ShelfProduct) {
  const photo = photoOf(product);
  if (photo) return unsplash(photo)({ src: photo.id, width: WIDTH });
  return product.image && shopPhoto({ src: product.image, width: WIDTH });
}

export const productData = (product: ShelfProduct, lang: Lang, { average, count }: Said) => ({
  "@context": "https://schema.org",
  "@type": "Product",
  name: product.name[lang],
  description: product.about[lang],
  image: pictureOf(product),
  // Without a review this must not be there
  aggregateRating: count > 0 ? { "@type": "AggregateRating", ratingValue: average, reviewCount: count } : undefined,
  offers: {
    "@type": "Offer",
    url: `${SITE}/${lang}/products/${encodeURIComponent(product.slug)}`,
    price: product.price,
    priceCurrency: "EGP",
    availability: `https://schema.org/${product.soldOut ? "OutOfStock" : "InStock"}`,
  },
});

/** A name with "</script>" in it cannot end the script. */
export const asScript = (data: object) => JSON.stringify(data).replace(/</g, "\\u003c");
