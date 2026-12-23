/** The two languages of the previews, and how text and numbers look in each. */

export type Lang = "en" | "ar";
export type Text = Record<Lang, string>;

export const LANG_COOKIE = "og_design_lang";

const LOCALE: Record<Lang, string> = { en: "en-EG", ar: "ar-EG" };

export function formatNumber(value: number, lang: Lang): string {
  return value.toLocaleString(LOCALE[lang]);
}

export function formatPrice(value: number, lang: Lang): string {
  return lang === "ar" ? `${formatNumber(value, lang)} ج.م` : `EGP ${formatNumber(value, lang)}`;
}

/** ٠١٢ becomes 012, so an Arabic keyboard works in number fields. */
export function toLatinDigits(text: string): string {
  return text.replace(/[٠-٩]/g, (digit) => String(digit.charCodeAt(0) - 0x0660));
}
