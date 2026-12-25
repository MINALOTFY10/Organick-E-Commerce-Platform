import { NextIntlClientProvider } from "next-intl";
import { EMPTY_ORDER, orderStore } from "@/components/shop/order-store";
import { MESSAGES } from "@/i18n/messages";
import type { Lang } from "@/lib/shop/lang";

/** Puts a part of the shop in a page of this language, with an empty order. */
export function inShop(lang: Lang, part: React.ReactNode) {
  orderStore.change(() => EMPTY_ORDER);
  return <NextIntlClientProvider locale={lang} messages={MESSAGES[lang]}>{part}</NextIntlClientProvider>;
}
