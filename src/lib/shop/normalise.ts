import { toLatinDigits } from "./lang";

/** Arabic letters have several forms that people mix up when typing: أ إ آ ا, ة ه, ى ي. */
export function normalise(text: string): string {
  return toLatinDigits(text)
    .toLowerCase()
    .replace(/[\u064B-\u0652\u0640]/g, "")
    .replace(/[أإآ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي")
    .replace(/\s+/g, " ")
    .trim();
}
