import type { Lang } from "@/lib/shop/lang";
import type Blog from "@/types/blog";
import type { Written } from "@/types/blog-section";

/** Taameya comes wrapped in an old newspaper, and you read it while you eat. */
export const SAY = {
  title: { en: "Read while you eat", ar: "اقرا وانت بتاكل" },
  about: { en: "Short stories about bread, ful, honey and what else is good in Cairo.", ar: "حكاوي قصيرة عن العيش والفول والعسل وكل حاجة طعمة في القاهرة." },
  read: { en: "Read it", ar: "اقراها" },
  older: { en: "And before that", ar: "وقبل كده" },
  all: { en: "All stories", ar: "كل الحكاوي" },
  by: { en: "By", ar: "بقلم" },
  buy: { en: "Hungry now?", ar: "جعت؟" },
  next: { en: "One more bite", ar: "كمان لقمة" },
  empty: { en: "Nothing to read yet", ar: "لسه مفيش حكاوي" },
  emptyText: { en: "We are still eating. The food is ready, the stories come later.", ar: "لسه بناكل. الأكل جاهز، والحكاوي جاية وراه." },
  food: { en: "All our food", ar: "كل الأكل" },
  silent: { en: "Stories still\u00a0asleep", ar: "الحكاوي لسه\u00a0نايمة" },
  silentText: { en: "They need up to a minute to wake up. Try again in a moment.", ar: "بتاخد لحد دقيقة عشان تصحى. جرب تاني بعد شوية." },
  again: { en: "Try again", ar: "جرب تاني" },
  asking: { en: "Trying", ar: "بنجرب" },
};

/** The text in the language of the page. Without Arabic it is the English one, for an Arabic page too. */
export const wordsIn = ({ en, ar }: Written, lang: Lang): { text: string; lang: Lang } => (lang === "ar" && ar ? { text: ar, lang } : { text: en, lang: "en" });

/** For an element with a text in it. English on an Arabic page says that it is English. */
export function put(written: Written, page: Lang): { children: string; lang?: Lang; dir?: "ltr" } {
  const { text, lang } = wordsIn(written, page);
  return lang === page ? { children: text } : { children: text, lang, dir: "ltr" };
}

/** Posts of the shop itself need no name under them. */
export const personOf = ({ author }: Blog) => (author.trim().toLowerCase() === "organick" ? undefined : author);

/** What the size of a giant title depends on: how long it is, and its longest word. */
export function sizeOf(written: Written, page: Lang) {
  const { text } = wordsIn(written, page);
  return { "--length": text.length, "--longest": Math.max(...text.split(/\s+/).map(({ length }) => length)) } as React.CSSProperties;
}
