import { NextIntlClientProvider } from "next-intl";
import type { BasketServer } from "@/components/shop/basket";
import { EMPTY_ORDER, orderStore } from "@/components/shop/order-store";
import { ShopProvider } from "@/components/shop/shop-provider";
import { MESSAGES } from "@/i18n/messages";
import type { Lang } from "@/lib/shop/lang";
import { BUILT_IN, type ShopData } from "@/lib/shop/shop-data";

const never = () => new Promise<never>(() => {});
/** The page works before the shop answers, so most tests do not need an answer. */
const SILENT: BasketServer = { read: never, put: never };

/** The tests run at any time of the day, so their shop never closes. */
const ALWAYS = { opens: "00:00", closes: "00:00" };

interface Around { shop?: Partial<ShopData>; server?: BasketServer; /** If the shop was open when the server made the page. */ open?: boolean }

/** Puts a part of the shop in the next page of this tab, which can have another language. */
export const nextPage = (lang: Lang, part: React.ReactNode, { shop, server = SILENT, open = true }: Around = {}) => (
  <NextIntlClientProvider locale={lang} messages={MESSAGES[lang]}><ShopProvider data={{ ...BUILT_IN, hours: ALWAYS, ...shop }} server={server} open={open}>{part}</ShopProvider></NextIntlClientProvider>
);

/** The same in a new tab, so with an empty order. */
export function inShop(lang: Lang, part: React.ReactNode, around?: Around) {
  sessionStorage.clear();
  orderStore.change(() => EMPTY_ORDER);
  return nextPage(lang, part, around);
}

/** What the shop has, but this is sold out. */
export const withoutGoods = (slug: string): Partial<ShopData> => ({ goods: { ...BUILT_IN.goods, [slug]: { ...BUILT_IN.goods[slug], soldOut: true } } });
