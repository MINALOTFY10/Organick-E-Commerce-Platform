import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { pageLang } from "@/i18n/page-lang";
import { getShelf } from "@/lib/api/shelf";
import { Basket } from "./_page/basket";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const say = await getTranslations({ locale: await pageLang(params), namespace: "shop" });
  return { title: say("basket"), robots: { index: false } };
}

export default async function Page({ params }: Props) {
  await pageLang(params);
  return <Basket shelf={await getShelf()} />;
}
