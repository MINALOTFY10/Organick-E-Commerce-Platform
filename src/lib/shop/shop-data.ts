/** What the shop knows: what it sells and for how much, who makes it, where it goes and what that costs. */

import { AREAS } from "@/components/map/cairo";
import { PRODUCTS } from "./catalog";
import type { Text } from "./lang";
import { MAKERS, type Maker, type MakerId } from "./makers";

export interface Goods { slug: string; name: Text; price: number; soldOut: boolean }

/** An area of the city. The map knows where it is and how its road runs. */
export interface Destination { id: string; name: Text; minutes: number }

export interface ShopData {
  goods: Record<string, Goods>;
  makers: Record<MakerId, Maker>;
  areas: Destination[];
  /** What bringing an order costs, and the smallest order before that, both in pounds. */
  fee: number;
  minimum: number;
}

const BREAKFASTS = [
  { slug: "taameya-breakfast", name: { en: "Taameya breakfast", ar: "فطار طعمية" }, price: 60 },
  { slug: "eggs-breakfast", name: { en: "Eggs breakfast", ar: "فطار بيض" }, price: 65 },
  { slug: "feteer-breakfast", name: { en: "Feteer breakfast", ar: "فطار فطير" }, price: 75 },
];

/** For the first visitor after a quiet time: the API sleeps then, and the page does not wait for it. */
export const BUILT_IN: ShopData = {
  goods: Object.fromEntries([...BREAKFASTS, ...PRODUCTS].map(({ slug, name, price }) => [slug, { slug, name, price, soldOut: false }])),
  makers: MAKERS,
  areas: AREAS.map(({ id, name, minutes }) => ({ id, name, minutes })),
  fee: 25,
  minimum: 60,
};
