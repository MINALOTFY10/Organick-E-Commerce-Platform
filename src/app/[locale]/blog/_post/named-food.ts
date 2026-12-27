import type { Lang } from "@/lib/shop/lang";
import { normalise } from "@/lib/shop/normalise";
import type { ShelfProduct } from "@/lib/shop/shelf";

/** Only words, with one space around each. */
const asWords = (text: string) => ` ${normalise(text).replace(/[^\p{L}\p{N}]+/gu, " ").trim()} `;

/** Where a name begins in the text, or -1. Arabic joins "and" to the next word: توم وزيت. */
const findName = (words: string, name: string, lang: Lang) =>
  [name, ...(lang === "ar" ? [` و${name.trimStart()}`] : [])].map((one) => words.indexOf(one)).filter((at) => at >= 0).sort((a, b) => a - b)[0] ?? -1;

/** The food that a post names and that is still there, in the order of the text. Its full name must be there, as whole words. */
export function foodNamedIn(texts: { text: string; lang: Lang }[], products: ShelfProduct[]): ShelfProduct[] {
  const all = texts.map(({ text, lang }) => ({ words: asWords(text), lang }));
  /** The number of the text and the place in it, or nothing. */
  const placeOf = ({ name }: ShelfProduct) =>
    all.map(({ words, lang }, at) => [at, findName(words, asWords(name[lang]), lang)]).find(([, place]) => place >= 0);
  return products
    .flatMap((product) => { const place = product.soldOut ? undefined : placeOf(product); return place ? [{ product, place }] : []; })
    .sort(({ place: a }, { place: b }) => a[0] - b[0] || a[1] - b[1])
    .map(({ product }) => product);
}
