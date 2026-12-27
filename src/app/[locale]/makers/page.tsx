import type { Metadata } from "next";
import { pageLang } from "@/i18n/page-lang";
import { getShopData } from "@/lib/api/shop-data";
import { MakersPosters } from "./_parts/makers-posters";
import { SAY } from "./_parts/say";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = await pageLang(params);
  return { title: SAY.title[lang], description: SAY.about[lang], alternates: { canonical: `/${lang}/makers`, languages: { en: "/en/makers", ar: "/ar/makers" } } };
}

export default async function Page({ params }: Props) {
  await pageLang(params);
  return <MakersPosters makers={(await getShopData()).makers} />;
}
