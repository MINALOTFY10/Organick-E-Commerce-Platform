/** The words that the basket, the checkout and the page after it share. */
import type { Text } from "@/lib/shop/lang";

export const SAY = {
  food: { en: "Food", ar: "الأكل" },
  delivery: { en: "Delivery", ar: "التوصيل" },
  total: { en: "Total", ar: "المجموع" },
  gone: { en: "Some of this is gone", ar: "فيه حاجة خلصت" },
  goneText: { en: "It costs nothing now. Take it out to order the rest.", ar: "مش محسوبة عليك. شيلها عشان تطلب الباقي." },
  takeOut: { en: "Take it out", ar: "شيلها" },
  add: { en: "Add something", ar: "زود حاجة" },
  empty: { en: "Nothing in here yet", ar: "لسه فاضية" },
  emptyText: { en: "Fresh bread, fruit and breakfast are one press away.", ar: "العيش والفاكهة والفطار على بعد ضغطة." },
  silent: { en: "The shop does not answer", ar: "المحل مش بيرد" },
  silentText: { en: "Your basket is safe. Try again in a moment.", ar: "سلتك زي ما هي. جرّب كمان شوية." },
  again: { en: "Try again", ar: "جرّب تاني" },
} satisfies Record<string, Text>;

/** What the smallest order still needs. */
export const more = (missing: string): Text => ({ en: `${missing} more`, ar: `ناقص ${missing}` });
export const smallest = (minimum: string): Text => ({ en: `The smallest order is ${minimum}, without delivery.`, ar: `أقل طلب ${minimum} من غير التوصيل.` });

export const CASH: Text = { en: "Keep the cash ready. You pay at the door.", ar: "جهّز الكاش. هتدفع على الباب." };
