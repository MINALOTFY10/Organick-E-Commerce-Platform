import type { Metadata } from "next";
import { pageLang } from "@/i18n/page-lang";
import { getShelf } from "@/lib/api/shelf";
import type { Text } from "@/lib/shop/lang";
import { SAY } from "../products/_parts/say";
import { Offers } from "./_page/offers";

type Props = { params: Promise<{ locale: string }> };

const ABOUT: Text = { en: "All the food that costs less at Organick today, with its old price.", ar: "كل الأكل اللي سعره نزل النهارده في أورجانيك، ومعاه سعره القديم." };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = await pageLang(params);
  return { title: SAY.offers[lang], description: ABOUT[lang], alternates: { canonical: `/${lang}/offers`, languages: { en: "/en/offers", ar: "/ar/offers" } } };
}

export default async function Page({ params }: Props) {
  await pageLang(params);
  return <Offers shelf={await getShelf()} />;
}
