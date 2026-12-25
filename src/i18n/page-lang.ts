import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import type { Lang } from "@/lib/shop/lang";
import { routing } from "./routing";

/**
 * The language of a page. Every page under `[locale]` starts with it: an unknown address below an old page,
 * such as /products/a/b, also arrives there, with "products" in the place of the language.
 */
export async function pageLang(params: Promise<{ locale: string }>): Promise<Lang> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  return locale;
}
