/** What search engines read about a post: https://developers.google.com/search/docs/appearance/structured-data/article */

import type { Lang } from "@/lib/shop/lang";
import { SITE } from "@/lib/site";
import type Blog from "@/types/blog";
import { inWidth, isWebAddress } from "../_parts/photo-address";
import { personOf, wordsIn } from "../_parts/say";

const WIDTH = 1200;

export const pictureOf = ({ heroImage }: Blog) => (isWebAddress(heroImage) ? inWidth(heroImage, WIDTH) : undefined);

export function postData(post: Blog, lang: Lang) {
  const person = personOf(post);
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: wordsIn(post.title, lang).text,
    description: wordsIn(post.subtitle, lang).text,
    image: pictureOf(post),
    datePublished: post.publishDate,
    author: person ? { "@type": "Person", name: person } : { "@type": "Organization", name: "Organick", url: SITE },
    url: `${SITE}/${lang}/blog/${encodeURIComponent(post.slug)}`,
  };
}
