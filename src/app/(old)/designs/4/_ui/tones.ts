import type { Product } from "../../_shared/catalog";

export const BASE = "/designs/4";

/** Each category has its own poster colour, so the colour tells you where you are. */
export const TONES: Record<Product["category"], string> = {
  bakery: "mango",
  dairy: "sky",
  fruit: "hibiscus",
  vegetables: "green",
  pantry: "tomato",
  meat: "mango",
  drinks: "green",
  frozen: "sky",
};
