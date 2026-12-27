/** The words of the account. */
import type { Text } from "@/lib/shop/lang";

export const SAY = {
  title: { en: "Your account", ar: "حسابك" },
  orders: { en: "Your orders", ar: "طلباتك" },
  none: { en: "Nothing ordered yet", ar: "لسه مطلبتش حاجة" },
  noneText: { en: "Your orders stand here, and you can order the same again with one press.", ar: "طلباتك هتبقى هنا، وتقدر تطلب نفس الطلب تاني بضغطة." },
  firstOrder: { en: "Look at the food", ar: "شوف الأكل" },
  older: { en: "Older orders", ar: "طلبات أقدم" },
  newer: { en: "Newer orders", ar: "طلبات أجدد" },
  liked: { en: "What you like", ar: "اللي بتحبه" },
  notLiked: { en: "Take it out of this list:", ar: "شيله من القايمة:" },
  doors: { en: "Your doors", ar: "أبوابك" },
  noDoors: { en: "No address yet. You can write one here, or when you order.", ar: "لسه مفيش عنوان. اكتبه هنا، أو وانت بتطلب." },
  first: { en: "We come here first", ar: "بنيجي هنا الأول" },
  makeFirst: { en: "Come here first", ar: "تعالوا هنا الأول" },
  change: { en: "Change", ar: "غيّر" },
  remove: { en: "Take it out", ar: "شيله" },
  another: { en: "Another address", ar: "عنوان تاني" },
  save: { en: "Save it", ar: "احفظه" },
  leave: { en: "Leave it", ar: "سيبه" },
  you: { en: "You", ar: "إنت" },
  name: { en: "Your name", ar: "اسمك" },
  needName: { en: "Write your name", ar: "اكتب اسمك" },
  saved: { en: "Saved", ar: "اتحفظ" },
  password: { en: "Change my password", ar: "غيّر الباسورد" },
  oldPassword: { en: "The password now", ar: "الباسورد دلوقتي" },
  newPassword: { en: "The new password", ar: "الباسورد الجديد" },
  passwordSaved: { en: "Your new password works", ar: "الباسورد الجديد شغال" },
  passwordSavedText: { en: "Other phones and computers have to sign in again.", ar: "أي موبايل أو كمبيوتر تاني لازم يدخل من جديد." },
  signOut: { en: "Sign out", ar: "اخرج" },
} satisfies Record<string, Text>;

export const REFUSED = {
  address: { title: { en: "We cannot save this address", ar: "مش عارفين نحفظ العنوان ده" }, text: { en: "Look at it again.", ar: "بص عليه تاني." } },
  name: { title: { en: "We cannot take this name", ar: "الاسم ده مش نافع" }, text: { en: "Write it in another way.", ar: "اكتبه بطريقة تانية." } },
  password: { title: { en: "That is not your password", ar: "ده مش الباسورد بتاعك" }, text: { en: "Look at the first answer again.", ar: "بص على أول إجابة تاني." } },
} satisfies Record<string, { title: Text; text: Text }>;

export const hello = (name: string): Text => ({ en: `Hello, ${name}`, ar: `أهلاً يا ${name}` });

/** "Eggs, Bread and 2 more" */
export function foodIn(names: string[], lang: "en" | "ar", number: (value: number) => string, most = 2): string {
  const shown = names.slice(0, most), rest = names.length - shown.length;
  const and = lang === "ar" ? " و" : " and ", comma = lang === "ar" ? "، " : ", ";
  if (rest > 0) return `${shown.join(comma)}${and}${number(rest)} ${lang === "ar" ? "كمان" : "more"}`;
  return shown.length > 1 ? `${shown.slice(0, -1).join(comma)}${and}${shown.at(-1)}` : shown.join();
}
