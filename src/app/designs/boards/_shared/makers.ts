/** Example makers and breakfast items for the identity boards. Every name and price here is invented. */

import { findProduct } from "../../_shared/catalog";
import type { Text } from "../../_shared/lang";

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

export interface Item {
  id: string;
  name: Text;
  price: number;
  maker: MakerId;
}

/** Food that is ready to eat. The shop does not sell these yet. */
export const READY = {
  ful: { id: "ful", name: { en: "Ful with oil and lemon", ar: "فول بالزيت والليمون" }, price: 30, maker: "samir" },
  taameya: { id: "taameya", name: { en: "Taameya, six pieces", ar: "طعمية، ٦ قطع" }, price: 25, maker: "samir" },
  pickles: { id: "pickles", name: { en: "Pickles", ar: "مخلل" }, price: 10, maker: "samir" },
  baladi: { id: "baladi", name: { en: "Baladi bread, five", ar: "عيش بلدي، ٥ أرغفة" }, price: 10, maker: "hoda" },
} satisfies Record<string, Item>;

/** A grocery item from the demo catalog, with the maker behind it. */
export function grocery(slug: string, maker: MakerId): Item {
  const product = findProduct(slug);
  if (!product) throw new Error(`No product called ${slug}`);
  return { id: slug, name: product.name, price: product.price, maker };
}
