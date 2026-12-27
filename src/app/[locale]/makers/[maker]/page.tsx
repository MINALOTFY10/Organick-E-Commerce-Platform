import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pageLang } from "@/i18n/page-lang";
import { getShelf } from "@/lib/api/shelf";
import { getShopData } from "@/lib/api/shop-data";
import { isMaker } from "@/lib/shop/makers";
import { generateMetadata as lostPage } from "../../not-found";
import { STORIES } from "../../_home/makers/stories";
import { MakerPage } from "./_page/maker-page";

type Props = { params: Promise<{ locale: string; maker: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const [lang, { maker }] = await Promise.all([pageLang(params), params]);
  if (!isMaker(maker)) return lostPage();
  const { name, craft, place } = (await getShopData()).makers[maker], path = `makers/${maker}`;
  const line = STORIES.find((story) => story.maker === maker)?.line[lang];
  return {
    title: name[lang], description: `${craft[lang]}${lang === "ar" ? "، " : ", "}${place[lang]}. ${line}`,
    alternates: { canonical: `/${lang}/${path}`, languages: { en: `/en/${path}`, ar: `/ar/${path}` } },
  };
}

export default async function Page({ params }: Props) {
  const [, { maker }] = await Promise.all([pageLang(params), params]);
  if (!isMaker(maker)) notFound();
  const { products } = await getShelf();
  return <MakerPage maker={maker} products={products.filter((one) => one.maker === maker)} />;
}
