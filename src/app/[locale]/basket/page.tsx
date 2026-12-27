import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { pageLang } from "@/i18n/page-lang";
import { getShelf } from "@/lib/api/shelf";
import { Basket } from "./_page/basket";
import { lookFrom } from "./_page/looks";

type Props = { params: Promise<{ locale: string }>; searchParams: Promise<{ look?: string | string[] }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const say = await getTranslations({ locale: await pageLang(params), namespace: "shop" });
  return { title: say("basket"), robots: { index: false } };
}

export default async function Page({ params, searchParams }: Props) {
  await pageLang(params);
  const [shelf, { look }] = await Promise.all([getShelf(), searchParams]);
  return <Basket shelf={shelf} look={lookFrom(look)} />;
}
