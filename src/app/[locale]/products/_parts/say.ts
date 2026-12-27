/** The words of the product pages. */
import type { Text } from "@/lib/shop/lang";

export const SAY = {
  all: { en: "All our food", ar: "كل الأكل" },
  need: { en: "I need", ar: "محتاج" },
  something: { en: "something fresh", ar: "حاجة طازة" },
  clear: { en: "Start again", ar: "ابدأ من الأول" },
  kinds: { en: "Kinds of food", ar: "أنواع الأكل" },
  everything: { en: "Everything", ar: "الكل" },
  offers: { en: "Cheaper today", ar: "أرخص النهارده" },
  cheapFirst: { en: "Cheapest first", ar: "الأرخص الأول" },
  was: { en: "was", ar: "بدل" },
  nothing: { en: "We do not have that yet.", ar: "ده لسه مش عندنا." },
  tryThis: { en: "Try another word, or look at everything.", ar: "جرّب كلمة تانية، أو شوف كل الأكل." },
  seeAll: { en: "Show everything", ar: "وريني الكل" },
  about: { en: "More about it", ar: "اعرف أكتر" },
  size: { en: "Size", ar: "الكمية" },
  from: { en: "Made by", ar: "من عند" },
  brings: { en: "Arrives", ar: "يوصلك" },
  price: { en: "Price", ar: "السعر" },
  take: { en: "Put it in my basket", ar: "حطه في السلة" },
} satisfies Record<string, Text>;

/** How many were found. Arabic has its own forms for one, two, a few and many. */
export function found(count: number, lang: "en" | "ar", number: (value: number) => string): string {
  if (lang === "en") return count === 1 ? "1 thing" : `${number(count)} things`;
  if (count === 1) return "حاجة واحدة";
  if (count === 2) return "حاجتين";
  return `${number(count)} ${count % 100 >= 3 && count % 100 <= 10 ? "حاجات" : "حاجة"}`;
}
