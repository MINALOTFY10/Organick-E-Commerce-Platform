import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { redirect } from "@/i18n/navigation";
import { pageLang } from "@/i18n/page-lang";
import { getShelf } from "@/lib/api/shelf";
import { Products } from "../_list/products";
import { fromOldAddress, type OldSearch } from "./old-address";

type Props = { params: Promise<{ locale: string }>; searchParams: Promise<OldSearch> };

/** A search is not a page of its own for Google. */
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = await pageLang(params), say = await getTranslations({ locale: lang, namespace: "shop" });
  return { title: say("allFood"), alternates: { canonical: `/${lang}/products`, languages: { en: "/en/products", ar: "/ar/products" } } };
}

export default async function Page({ params, searchParams }: Props) {
  const lang = await pageLang(params);
  const [shelf, address] = await Promise.all([getShelf(), searchParams]);
  const query = fromOldAddress(address, shelf);
  if (query) redirect({ href: { pathname: "/products", query }, locale: lang });
  return <Products shelf={shelf} />;
}
