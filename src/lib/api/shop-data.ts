/** What the shop knows, from the API (server side only). */

import { BUILT_IN, type Goods, type ShopData } from "@/lib/shop/shop-data";
import type { MakerId } from "@/lib/shop/makers";
import { apiGet } from "./client";
import { inTime } from "./in-time";

export const REVALIDATE_SECONDS = 300;
/** The most that the API gives in one answer. */
const ALL = 100;

export const text = (en: string, ar: string | null | undefined) => ({ en, ar: ar || en });

/** Everything that is for sale now. */
export const getShopProducts = async () =>
  (await apiGet("/api/v{version}/Products", { query: { pageSize: ALL }, revalidate: REVALIDATE_SECONDS })).items;

async function getGoods(): Promise<ShopData["goods"]> {
  const products = await getShopProducts();
  const goods = products.map(({ slug, name, nameAr, startingPrice, isInStock }): Goods => (
    { slug, name: text(name, nameAr), price: Number(startingPrice), soldOut: !isInStock }
  ));
  // The home page has a photo and a place for some products. When the shop stops selling one, it is sold out there
  const gone = Object.values(BUILT_IN.goods).map((one) => ({ ...one, soldOut: true }));
  return Object.fromEntries([...gone, ...goods].map((one) => [one.slug, one]));
}

async function getMakers(): Promise<ShopData["makers"]> {
  const makers = await apiGet("/api/v{version}/makers", { revalidate: REVALIDATE_SECONDS });
  // Only makers with a photo and a story in the website can be shown
  const known = makers.filter(({ slug }) => slug in BUILT_IN.makers).map((one) => [one.slug as MakerId, {
    name: text(one.name, one.nameAr), place: text(one.place, one.placeAr), craft: text(one.craft, one.craftAr),
  }]);
  return { ...BUILT_IN.makers, ...Object.fromEntries(known) };
}

async function getDelivery(): Promise<Pick<ShopData, "areas" | "fee" | "minimum" | "hours">> {
  const { fee, minimumOrder, opensAt, closesAt, areas } = await apiGet("/api/v{version}/delivery", { revalidate: REVALIDATE_SECONDS });
  // The map draws a road to each area, so it can only show areas that it knows
  const known = areas.filter(({ slug }) => BUILT_IN.areas.some(({ id }) => id === slug));
  return {
    fee: Number(fee),
    minimum: Number(minimumOrder),
    // An API from before the hours does not send them. They come as 08:00:00
    hours: opensAt && closesAt ? { opens: opensAt.slice(0, 5), closes: closesAt.slice(0, 5) } : BUILT_IN.hours,
    areas: known.length > 0 ? known.map(({ slug, name, nameAr, minutes }) => ({ id: slug, name: text(name, nameAr), minutes: Number(minutes) })) : BUILT_IN.areas,
  };
}

/** Never fails, and never keeps a visitor waiting: each part that the API does not give is the built-in one. */
export async function getShopData(): Promise<ShopData> {
  const { goods: builtInGoods, makers: builtInMakers, ...builtInDelivery } = BUILT_IN;
  const [goods, makers, delivery] = await Promise.all([
    inTime(getGoods(), builtInGoods), inTime(getMakers(), builtInMakers), inTime(getDelivery(), builtInDelivery),
  ]);
  return { goods, makers, ...delivery };
}
