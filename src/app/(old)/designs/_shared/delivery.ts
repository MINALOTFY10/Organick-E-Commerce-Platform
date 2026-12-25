/** Delivery facts. Fee, minimum and hours are the owner's; areas and minutes are demo values. */

import type { Text } from "./lang";

export { DELIVERY_FEE, MINIMUM_ORDER } from "@/lib/shop/delivery";

export const OPENS_AT = 8;
export const CLOSES_AT = 24;

export interface Area {
  id: string;
  name: Text;
  minutes: number;
  /** Position on the map of design 6, in its own units. */
  x: number;
  y: number;
}

export const AREAS: Area[] = [
  { id: "maadi", name: { en: "Maadi", ar: "المعادي" }, minutes: 45, x: 470, y: 600 },
  { id: "dokki", name: { en: "Dokki", ar: "الدقي" }, minutes: 35, x: 255, y: 370 },
  { id: "zamalek", name: { en: "Zamalek", ar: "الزمالك" }, minutes: 30, x: 372, y: 268 },
  { id: "nasr-city", name: { en: "Nasr City", ar: "مدينة نصر" }, minutes: 40, x: 720, y: 330 },
  { id: "heliopolis", name: { en: "Heliopolis", ar: "مصر الجديدة" }, minutes: 45, x: 738, y: 160 },
  { id: "october", name: { en: "6th of October", ar: "٦ أكتوبر" }, minutes: 60, x: 125, y: 520 },
];

export const isOpenAt = (hour: number) => hour >= OPENS_AT && hour < CLOSES_AT;
