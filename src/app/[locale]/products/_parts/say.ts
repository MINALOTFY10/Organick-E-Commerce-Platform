/** The words of the product pages. */
import type { Text } from "@/lib/shop/lang";

export const SAY = {
  need: { en: "I need", ar: "محتاج" },
  something: { en: "something fresh", ar: "حاجة طازة" },
  clear: { en: "Start again", ar: "ابدأ من الأول" },
  kinds: { en: "Kinds of food", ar: "أنواع الأكل" },
  everything: { en: "Everything", ar: "الكل" },
  offers: { en: "Cheaper today", ar: "أرخص النهارده" },
  noOffers: { en: "Nothing is cheaper today", ar: "مفيش عروض النهارده" },
  noOffersText: { en: "Look again tomorrow. The rest is as good as always.", ar: "بص تاني بكرة. والباقي حلو زي كل يوم." },
  cheapFirst: { en: "Cheapest first", ar: "الأرخص الأول" },
  nothing: { en: "We do not have that yet.", ar: "ده لسه مش عندنا." },
  tryThis: { en: "Try another word, or look at everything.", ar: "جرّب كلمة تانية، أو شوف كل الأكل." },
  seeAll: { en: "Show everything", ar: "وريني الكل" },
  about: { en: "More about it", ar: "اعرف أكتر" },
  size: { en: "Size", ar: "الكمية" },
  from: { en: "Made by", ar: "من عند" },
  brings: { en: "Arrives", ar: "يوصلك" },
  price: { en: "Price", ar: "السعر" },
  take: { en: "Put it in my basket", ar: "حطه في السلة" },
  like: { en: "I like it", ar: "بحبه" },
  liked: { en: "You like it", ar: "إنت بتحبه" },
  said: { en: "What people say", ar: "الناس قالت إيه" },
  nobody: { en: "Nobody said anything yet. Did you eat it?", ar: "لسه محدش قال حاجة. إنت أكلته؟" },
  sayIt: { en: "Say how it was", ar: "قول كان عامل إيه" },
  how: { en: "How was it?", ar: "كان عامل إيه؟" },
  words: { en: "Tell us more", ar: "احكيلنا أكتر" },
  needRating: { en: "Choose how it was", ar: "اختار كان عامل إيه" },
  needWords: { en: "Write a few words", ar: "اكتب كلمتين" },
  send: { en: "Send it", ar: "ابعته" },
  leave: { en: "Leave it", ar: "سيبه" },
  change: { en: "Change it", ar: "غيّره" },
  remove: { en: "Take it out", ar: "شيله" },
  weRead: { en: "We read it first", ar: "هنقراه الأول" },
  weReadText: { en: "Then other people can see it.", ar: "وبعدها الناس كلها تشوفه." },
  notShown: { en: "Only you see this", ar: "إنت بس اللي شايف ده" },
  notShownText: { en: "We did not put it in the shop. You can write it in another way.", ar: "محطيناهوش في المحل. تقدر تكتبه بطريقة تانية." },
} satisfies Record<string, Text>;

export const REFUSED = { title: { en: "That did not work", ar: "مانفعش" }, text: { en: "Look at it again.", ar: "بص عليه تاني." } };

/** From the best to the worst. The API counts them 5 to 1. */
export const RATINGS: Text[] = [
  { en: "I want it again", ar: "عايزه تاني" },
  { en: "Good", ar: "حلو" },
  { en: "Fine", ar: "ماشي الحال" },
  { en: "Not so good", ar: "مش قد كده" },
  { en: "Not for me", ar: "مش ليا" },
];
export const wordFor = (rating: number): Text => RATINGS[RATINGS.length - rating] ?? RATINGS[0];

/** "of 5, from 12 people". Arabic has its own forms for one, two, a few and many. */
export function people(count: number, lang: "en" | "ar", number: (value: number) => string): string {
  if (lang === "en") return `of 5, from ${count === 1 ? "one person" : `${number(count)} people`}`;
  const who = count === 1 ? "واحد" : count === 2 ? "اتنين" : `${number(count)} ${count % 100 >= 3 && count % 100 <= 10 ? "ناس" : "واحد"}`;
  return `من ${number(5)}، رأي ${who}`;
}

/** How many were found. Arabic has its own forms for one, two, a few and many. */
export function found(count: number, lang: "en" | "ar", number: (value: number) => string): string {
  if (lang === "en") return count === 1 ? "1 thing" : `${number(count)} things`;
  if (count === 1) return "حاجة واحدة";
  if (count === 2) return "حاجتين";
  return `${number(count)} ${count % 100 >= 3 && count % 100 <= 10 ? "حاجات" : "حاجة"}`;
}
