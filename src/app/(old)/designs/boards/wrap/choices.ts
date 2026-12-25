import type { Text } from "../../_shared/lang";
import type { MakerId } from "../_shared/makers";

interface Option {
  short: Text;
  price: number;
  maker: MakerId;
}

/** The four parts of a wrap. Example items only. */
export const CHOICES: { id: string; question: Text; options: Option[] }[] = [
  {
    id: "bread", question: { en: "Bread", ar: "العيش" },
    options: [
      { short: { en: "Baladi bread", ar: "عيش بلدي" }, price: 5, maker: "hoda" },
      { short: { en: "Fino roll", ar: "عيش فينو" }, price: 6, maker: "hoda" },
    ],
  },
  {
    id: "filling", question: { en: "Filling", ar: "الحشو" },
    options: [
      { short: { en: "Taameya", ar: "طعمية" }, price: 25, maker: "samir" },
      { short: { en: "Ful", ar: "فول" }, price: 30, maker: "samir" },
      { short: { en: "Eggs", ar: "بيض" }, price: 28, maker: "nagy" },
    ],
  },
  {
    id: "side", question: { en: "On the side", ar: "جنبه" },
    options: [
      { short: { en: "Pickles", ar: "مخلل" }, price: 10, maker: "samir" },
      { short: { en: "Tomatoes", ar: "طماطم" }, price: 12, maker: "farid" },
    ],
  },
  {
    id: "drink", question: { en: "Drink", ar: "المشروب" },
    options: [
      { short: { en: "Milky tea", ar: "شاي بلبن" }, price: 20, maker: "nagy" },
      { short: { en: "Orange juice", ar: "عصير برتقال" }, price: 30, maker: "farid" },
    ],
  },
];

export const SAY = {
  title: { en: "The wrap", ar: "اللفة" },
  promise: { en: "Hot from the maker, folded in paper, on your desk before nine.", ar: "سخنة من صاحبها، ملفوفة في ورق، على مكتبك قبل تسعة." },
  build: { en: "Make your wrap", ar: "اعمل لفتك" },
  change: { en: "Change", ar: "غيّر" },
  in: { en: " in ", ar: " في " },
  with: { en: ", with ", ar: "، مع " },
  and: { en: " and ", ar: " و" },
  order: { en: "Send me this", ar: "ابعتلي دي" },
  at: { en: "At your door in Dokki, 8:35", ar: "على بابك في الدقي ٨:٣٥" },
  labels: { en: "For the kitchen", ar: "للمطبخ" },
} satisfies Record<string, Text>;
