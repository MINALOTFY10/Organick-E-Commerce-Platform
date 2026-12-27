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

/** Not every word: "toString" is in every object, but it is no maker. */
export const isMaker = (id: string): id is MakerId => Object.hasOwn(MAKERS, id);

/** Who makes what in the built-in shelf. The API says it for everything that it knows. */
export const MADE_BY: Record<string, MakerId | undefined> = {
  "taameya-breakfast": "samir",
  "feteer-breakfast": "hoda", "whole-wheat-bread": "hoda", "cardamom-rusk": "hoda",
  "eggs-breakfast": "nagy", "fresh-cow-milk": "nagy", "free-range-eggs": "nagy", "natural-yogurt": "nagy", "cheddar-block": "nagy", "unsalted-butter": "nagy",
  "forest-honey": "warda", "medjool-dates": "warda", "strawberry-jam": "warda",
  "pomegranates": "farid", "mangoes": "farid", "oranges": "farid", "strawberries": "farid", "watermelon": "farid", "bananas": "farid",
  "tomatoes": "farid", "bell-peppers": "farid", "cucumbers": "farid", "red-onions": "farid", "potatoes": "farid", "garlic": "farid",
};
