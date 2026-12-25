/** The people behind the food. Every name is invented: this is a portfolio project. */

import type { Text } from "./lang";

export interface Maker {
  name: Text;
  place: Text;
  craft: Text;
}

export const MAKERS = {
  samir: { name: { en: "Samir's Bean Pot", ar: "قدرة سمير" }, place: { en: "Sayeda Zeinab", ar: "السيدة زينب" }, craft: { en: "Ful and taameya", ar: "فول وطعمية" } },
  hoda: { name: { en: "Hoda's Oven", ar: "فرن هدى" }, place: { en: "Shubra", ar: "شبرا" }, craft: { en: "Bread", ar: "عيش" } },
  nagy: { name: { en: "Nagy Dairy", ar: "ألبان ناجي" }, place: { en: "Tanta", ar: "طنطا" }, craft: { en: "Milk and eggs", ar: "لبن وبيض" } },
  warda: { name: { en: "Warda's Bees", ar: "نحل وردة" }, place: { en: "Fayoum", ar: "الفيوم" }, craft: { en: "Honey and jam", ar: "عسل ومربى" } },
  farid: { name: { en: "Farid and Sons", ar: "فريد وأولاده" }, place: { en: "Nubaria", ar: "النوبارية" }, craft: { en: "Vegetables and fruit", ar: "خضار وفاكهة" } },
} satisfies Record<string, Maker>;

export type MakerId = keyof typeof MAKERS;
