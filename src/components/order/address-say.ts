/** The words of the address form. */
import type { Text } from "@/lib/shop/lang";

export const SAY = {
  name: { en: "Your name", ar: "اسمك" },
  phone: { en: "Phone", ar: "التليفون" },
  phoneHint: { en: "11 digits, for example 010 1234 5678", ar: "١١ رقم، زي 010 1234 5678" },
  area: { en: "Area", ar: "المنطقة" },
  areaHint: { en: "This address has no area yet", ar: "العنوان ده لسه من غير منطقة" },
  street: { en: "Street, building and flat", ar: "الشارع والعمارة والشقة" },
  needName: { en: "Write your name", ar: "اكتب اسمك" },
  needPhone: { en: "Write a phone number of 11 digits", ar: "اكتب رقم تليفون من ١١ رقم" },
  needStreet: { en: "Write where the driver should go", ar: "اكتب الطيار يروح فين" },
} satisfies Record<string, Text>;
