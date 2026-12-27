import type { Metadata } from "next";
import { pageLang } from "@/i18n/page-lang";
import { getShelf } from "@/lib/api/shelf";
import { Products } from "../_lists/products";
import { looksFrom } from "../_parts/looks";
import { SAY } from "../_parts/say";

type Param = string | string[] | undefined;
type Props = { params: Promise<{ locale: string }>; searchParams: Promise<{ list?: Param; page?: Param }> };

/** A search is not a page of its own for Google. */
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = await pageLang(params);
  return { title: SAY.all[lang], alternates: { canonical: `/${lang}/products`, languages: { en: "/en/products", ar: "/ar/products" } } };
}

export default async function Page({ params, searchParams }: Props) {
  await pageLang(params);
  const [shelf, query] = await Promise.all([getShelf(), searchParams]);
  return <Products shelf={shelf} looks={looksFrom(query)} />;
}
