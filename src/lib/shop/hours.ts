/** When the shop is open, and how that is said. */

import { formatNumber, type Lang, type Text } from "./lang";

/** Times by the clock of Cairo, such as 08:00. The same time twice means that the shop never closes. It can also close after midnight. */
export interface Hours { opens: string; closes: string }

const CAIRO = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", hourCycle: "h23", timeZone: "Africa/Cairo" });

export function isOpen({ opens, closes }: Hours, at = new Date()): boolean {
  const now = CAIRO.format(at);
  if (opens === closes) return true;
  return opens < closes ? now >= opens && now < closes : now >= opens || now < closes;
}

/** Only the numbers of a time, as on a clock with twelve hours: 8 or 8:30. */
export function clockTime(time: string, lang: Lang): string {
  const [hour, minute] = time.split(":").map(Number);
  const parts = [formatNumber(hour % 12 || 12, lang)];
  if (minute > 0) parts.push(minute.toLocaleString(lang === "ar" ? "ar-EG" : "en", { minimumIntegerDigits: 2 }));
  return parts.join(":");
}

const partOfDay = (hour: number) => (hour >= 4 && hour < 12 ? "الصبح" : hour >= 12 && hour < 15 ? "الضهر" : hour >= 15 && hour < 18 ? "العصر" : "بالليل");

/** 8 AM or ٨ الصبح. The emails of the API say it in the same way (EmailWords.cs). */
export function timeInWords(time: string, lang: Lang): string {
  const hour = Number(time.slice(0, 2));
  if (time === "00:00") return lang === "ar" ? "نص الليل" : "midnight";
  if (lang === "ar") return `${clockTime(time, lang)} ${partOfDay(hour)}`;
  return time === "12:00" ? "noon" : `${clockTime(time, lang)} ${hour < 12 ? "AM" : "PM"}`;
}

export function hoursInWords({ opens, closes }: Hours, lang: Lang): string {
  if (opens === closes) return lang === "ar" ? "مفتوح ليل ونهار" : "Open day and night";
  const from = timeInWords(opens, lang), to = timeInWords(closes, lang);
  if (lang === "en") return `Open ${from} to ${to}`;
  return `مفتوح من ${from} ${closes === "00:00" ? "ل" : "لحد "}${to}`;
}

const inBoth = (say: (lang: Lang) => string): Text => ({ en: say("en"), ar: say("ar") });

/** Stands where the shop says the minutes when it is open. */
export const fromTime = (opens: string): Text => inBoth((lang) => `${lang === "ar" ? "من" : "from"} ${timeInWords(opens, lang)}`);

/** Before the order. */
export const CLOSED: Text = { en: "We are closed now", ar: "إحنا قافلين دلوقتي" };
export const orderAnyway = (opens: string): Text => ({
  en: `Order now, and we bring it after ${timeInWords(opens, "en")}.`, ar: `اطلب دلوقتي، ونجيبهولك بعد ${timeInWords(opens, "ar")}.`,
});

/** After it. */
export const opensLater = (opens: string): Text => ({
  en: `We are closed now. We open at ${timeInWords(opens, "en")}, then we wrap it and bring it.`,
  ar: `إحنا قافلين دلوقتي. هنفتح الساعة ${timeInWords(opens, "ar")}، ونلفه ونجيبهولك.`,
});
