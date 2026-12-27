import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pageLang } from "@/i18n/page-lang";
import { getFromShelf } from "@/lib/api/shelf";
import { looksFrom } from "../_parts/looks";
import { ProductPage } from "../_pages/product-page";

type Param = string | string[] | undefined;
type Props = { params: Promise<{ locale: string; slug: string }>; searchParams: Promise<{ list?: Param; page?: Param }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const [lang, { slug }] = await Promise.all([pageLang(params), params]);
  const found = await getFromShelf(slug);
  if (!found) return {};
  const { name, about } = found.product, path = `products/${encodeURIComponent(slug)}`;
  return { title: name[lang], description: about[lang], alternates: { canonical: `/${lang}/${path}`, languages: { en: `/en/${path}`, ar: `/ar/${path}` } } };
}

export default async function Page({ params, searchParams }: Props) {
  await pageLang(params);
  const [{ slug }, query] = await Promise.all([params, searchParams]);
  const found = await getFromShelf(slug);
  if (!found) notFound();
  return <ProductPage {...found} looks={looksFrom(query)} />;
}
