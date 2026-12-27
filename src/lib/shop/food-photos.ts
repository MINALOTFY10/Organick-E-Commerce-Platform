/** One photo for each product: big real food. Free photos from Unsplash, see photos.ts. */

import type { FreePhoto } from "./photos";
import type { ShelfProduct } from "./shelf";

export interface FoodPhoto extends FreePhoto {
  /** Width and height of the photo, or of the part we use. */
  size: [number, number];
  /** The middle of the food, in hundredths of the photo. It stays in sight in every frame. */
  middle: [number, number];
  /** A light photo needs dark letters. */
  pale?: true;
  /** Its foot is full of small things, so blue letters do not show there. */
  busyFoot?: true;
}

/** The order is also the order of the food in the shop. */
export const FOOD_PHOTOS: Record<string, FoodPhoto> = {
  "taameya-breakfast": { id: "1593001869807-9b07543c8688", size: [6000, 4000], middle: [36, 52] },
  "eggs-breakfast": { id: "1759216280830-e3d4a195f104", size: [6000, 4000], middle: [48, 48] },
  "feteer-breakfast": { id: "1692780941305-b93b13fb87b4", size: [6000, 4000], middle: [52, 55] },
  "whole-wheat-bread": { id: "1589367920969-ab8e050bbb04", size: [3957, 5936], middle: [50, 53] },
  "cardamom-rusk": { id: "1706167754899-36a714b5dc66", size: [5922, 3948], middle: [40, 55] },
  "pomegranates": { id: "1541344999736-83eca272f6fc", size: [6000, 4000], middle: [45, 40] },
  "mangoes": { id: "1605027990121-cbae9e0642df", size: [4608, 3072], middle: [50, 60] },
  "oranges": { id: "1580052614034-c55d20bfee3b", size: [3648, 5472], middle: [58, 63] },
  "strawberries": { id: "1543158181-e6f9f6712055", size: [5760, 3840], middle: [50, 50] },
  "watermelon": { id: "1587049352846-4a222e784d38", size: [4000, 4000], middle: [52, 58], pale: true },
  "bananas": { id: "1571771894821-ce9b6c11b08e", size: [9000, 9000], middle: [48, 57], pale: true },
  "medjool-dates": { id: "1679949499517-1ce03d17f20b", size: [5164, 3443], middle: [50, 60] },
  "tomatoes": { id: "1767978529638-ff1faefa00c5", size: [4272, 2848], middle: [45, 55] },
  "bell-peppers": { id: "1592548868664-f8b4e4b1cfb7", size: [3595, 5339], middle: [55, 50] },
  "cucumbers": { id: "1449300079323-02e209d9d3a6", size: [4160, 3120], middle: [50, 60] },
  "red-onions": { id: "1508747703725-719777637510", size: [3867, 2900], middle: [50, 55] },
  "potatoes": { id: "1518977676601-b53f82aba655", size: [3888, 2592], middle: [50, 50] },
  "garlic": { id: "1540148426945-6cf22a6b2383", size: [6720, 4480], middle: [55, 55] },
  "fresh-cow-milk": { id: "1634141510639-d691d86f47be", size: [4000, 5000], middle: [50, 48], pale: true },
  "free-range-eggs": { id: "1623428454609-8ed6a4628b66", size: [3504, 2336], middle: [45, 55] },
  "natural-yogurt": { id: "1562114808-b4b33cf60f4f", cut: { x: 1040, y: 0, width: 3120, height: 3689 }, size: [3120, 3689], middle: [50, 60] },
  "cheddar-block": { id: "1618164436241-4473940d1f5c", size: [5616, 3744], middle: [35, 50] },
  "unsalted-butter": { id: "1660190368311-64d54386e494", size: [3376, 6000], middle: [54, 72], pale: true },
  "forest-honey": { id: "1587049352851-8d4e89133924", size: [2667, 4000], middle: [48, 55] },
  "olive-oil": { id: "1474979266404-7eaacbcd87c5", size: [2848, 3952], middle: [52, 48] },
  "rolled-oats": { id: "1614373532018-92a75430a0da", size: [2838, 4257], middle: [50, 50], pale: true, busyFoot: true },
  "penne-pasta": { id: "1621996346565-e3dbc646d9a9", size: [2706, 2706], middle: [55, 55] },
  "salmon-fillet": { id: "1499125562588-29fb8a56b5d5", size: [5472, 3078], middle: [47, 50] },
  "whole-chicken": { id: "1587593810167-a84920ea0781", size: [6000, 4000], middle: [42, 48] },
  "chicken-breast": { id: "1604503468506-a8da13d82791", size: [4000, 6000], middle: [50, 48] },
  "black-tea": { id: "1571934811356-5cc061b6821f", size: [3872, 2592], middle: [55, 45] },
  "mineral-water": { id: "1616118132534-381148898bb4", size: [4328, 5410], middle: [50, 65], pale: true },
  "vanilla-ice-cream": { id: "1560008581-09826d1de69e", size: [1968, 2576], middle: [62, 62], pale: true, busyFoot: true },
  "green-peas": { id: "1592394533824-9440e5d68530", size: [4032, 3024], middle: [50, 55] },
};

export const photoOf = ({ slug }: Pick<ShelfProduct, "slug">): FoodPhoto | undefined => FOOD_PHOTOS[slug];

/** The shop's own photos are on Cloudinary, which can make every size. An address from somewhere else stays as it is. */
export const shopPhoto = ({ src, width }: { src: string; width: number }) =>
  src.replace(/^(https:\/\/res\.cloudinary\.com\/[^/]+\/image\/upload\/)/, `$1w_${width},c_limit,q_auto,f_auto/`);

const ORDER = Object.keys(FOOD_PHOTOS);
const placeOf = (slug: string) => (ORDER.includes(slug) ? ORDER.indexOf(slug) : ORDER.length);

/** Our order first, and then what the shop added later. */
export const inShopOrder = <Item extends { slug: string }>(items: Item[]) => [...items].sort((a, b) => placeOf(a.slug) - placeOf(b.slug));
