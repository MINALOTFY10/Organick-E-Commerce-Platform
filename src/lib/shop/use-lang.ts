import { useLocale } from "next-intl";
import { formatDate, formatNumber, formatPrice, type Text } from "./lang";

/** The language of the page, and how text, prices and numbers look in it. The address decides the language. */
export function useLang() {
  const lang = useLocale();
  return {
    lang,
    /** Picks the language of this page. */
    t: (text: Text) => text[lang],
    price: (value: number) => formatPrice(value, lang),
    date: (value: string) => formatDate(value, lang),
    number: (value: number) => formatNumber(value, lang),
  };
}
