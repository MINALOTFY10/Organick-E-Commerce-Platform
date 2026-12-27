import type { OrderAnswer } from "@/actions/place-order";
import type { Text } from "@/lib/shop/lang";

export const SAY = {
  which: { en: "Which door?", ar: "أنهي باب؟" },
  another: { en: "Another address", ar: "عنوان تاني" },
  name: { en: "Your name", ar: "اسمك" },
  phone: { en: "Phone", ar: "التليفون" },
  phoneHint: { en: "11 digits, for example 010 1234 5678", ar: "١١ رقم، زي 010 1234 5678" },
  area: { en: "Area", ar: "المنطقة" },
  areaHint: { en: "This address has no area yet", ar: "العنوان ده لسه من غير منطقة" },
  street: { en: "Street, building and flat", ar: "الشارع والعمارة والشقة" },
  note: { en: "A word for the driver", ar: "كلمة للطيار" },
  noteHint: { en: "For example: ring twice, the bell is weak", ar: "مثلاً: رن مرتين، الجرس ضعيف" },
  cash: { en: "Cash at your door", ar: "كاش على باب البيت" },
  order: { en: "Place the order", ar: "أكد الطلب" },
  back: { en: "Back to the basket", ar: "رجوع للسلة" },
  check: { en: "Something is missing", ar: "فيه حاجة ناقصة" },
  checkText: { en: "Look at the marked answers.", ar: "بص على الخانات المتعلمة." },
  needName: { en: "Write your name", ar: "اكتب اسمك" },
  needPhone: { en: "Write a phone number of 11 digits", ar: "اكتب رقم تليفون من ١١ رقم" },
  needStreet: { en: "Write where the driver should go", ar: "اكتب الطيار يروح فين" },
  signIn: { en: "Sign in", ar: "ادخل" },
  myOrders: { en: "Look at my orders", ar: "شوف طلباتي" },
} satisfies Record<string, Text>;

type Problem = NonNullable<OrderAnswer["problem"]>;

export const PROBLEM: Record<Problem, { title: Text; text: Text }> = {
  signIn: { title: { en: "Please sign in again", ar: "ادخل تاني لو سمحت" }, text: { en: "Your basket stays as it is.", ar: "سلتك هتفضل زي ما هي." } },
  address: { title: { en: "We cannot use this address", ar: "العنوان ده مش نافع" }, text: { en: "Look at it again, or write another one. Nothing is ordered yet.", ar: "بص عليه تاني أو اكتب عنوان غيره. لسه مفيش حاجة اتطلبت." } },
  changed: { title: { en: "Your basket changed", ar: "سلتك اتغيرت" }, text: { en: "Something is gone, or there is not enough of it. Nothing is ordered yet.", ar: "فيه حاجة خلصت أو مش كفاية. لسه مفيش حاجة اتطلبت." } },
  silent: { title: { en: "The shop does not answer", ar: "المحل مش بيرد" }, text: { en: "Nothing is ordered yet. Try again in a moment.", ar: "لسه مفيش حاجة اتطلبت. جرّب كمان شوية." } },
  unsure: { title: { en: "We are not sure it arrived", ar: "مش متأكدين إن الطلب وصل" }, text: { en: "Look at your orders before you try again, so you do not order twice.", ar: "بص على طلباتك قبل ما تجرّب تاني، عشان ما تطلبش مرتين." } },
};
