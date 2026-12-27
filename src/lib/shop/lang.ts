/** The two languages of the shop, and how text and numbers look in each. */

export type Lang = "en" | "ar";
export type Text = Record<Lang, string>;

const LOCALE: Record<Lang, string> = { en: "en-EG", ar: "ar-EG" };

export function formatNumber(value: number, lang: Lang): string {
  return value.toLocaleString(LOCALE[lang]);
}

export function formatPrice(value: number, lang: Lang): string {
  return lang === "ar" ? `${formatNumber(value, lang)} ج.م` : `EGP ${formatNumber(value, lang)}`;
}

/** 27 December, or ٢٧ ديسمبر. The day is the one in Cairo, so the server and the browser write the same. */
export function formatDate(value: string, lang: Lang, withYear = false): string {
  return new Date(value).toLocaleDateString(LOCALE[lang].replace("en-EG", "en-GB"), { day: "numeric", month: "long", year: withYear ? "numeric" : undefined, timeZone: "Africa/Cairo" });
}

/** ٠١٢ becomes 012, so an Arabic keyboard works in number fields. */
export function toLatinDigits(text: string): string {
  return text.replace(/[٠-٩]/g, (digit) => String(digit.charCodeAt(0) - 0x0660));
}
