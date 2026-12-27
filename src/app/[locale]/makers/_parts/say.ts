/** The words of the makers pages. */
import type { Text } from "@/lib/shop/lang";

export const SAY = {
  title: { en: "The people behind your food", ar: "الناس اللي ورا أكلك" },
  about: { en: "Our makers, from Shubra to Fayoum. Know the name and the place behind your food, and buy from them here.", ar: "أصحاب الأكل من شبرا للفيوم. اعرف اسم ومكان اللي عمل أكلك، واشتري منه من هنا." },
  next: { en: "Now meet", ar: "وكمان عندنا" },
  go: { en: "See the food", ar: "شوف الأكل" },
  all: { en: "All our makers", ar: "كل أصحاب الأكل" },
} satisfies Record<string, Text>;

export const foodFrom = (name: Text): Text => ({ en: `From ${name.en}`, ar: `من ${name.ar}` });
