import type { Metadata } from "next";
import { pageLang } from "@/i18n/page-lang";
import { getShopData } from "@/lib/api/shop-data";
import { Choice, lookFrom } from "./_choice/choice";
import { MakersMap } from "./_map/makers-map";
import { MakersPosters } from "./_posters/makers-posters";
import { SAY } from "./_parts/say";

type Props = { params: Promise<{ locale: string }>; searchParams: Promise<{ look?: string | string[] }> };

const LOOK = { Map: MakersMap, Posters: MakersPosters };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = await pageLang(params);
  return { title: SAY.title[lang], description: SAY.about[lang], alternates: { canonical: `/${lang}/makers`, languages: { en: "/en/makers", ar: "/ar/makers" } } };
}

export default async function Page({ params, searchParams }: Props) {
  await pageLang(params);
  const [{ look: asked }, { makers }] = await Promise.all([searchParams, getShopData()]);
  const look = lookFrom(asked), Makers = LOOK[look];
  return (
    <>
      <Choice look={look} />
      <Makers makers={makers} />
    </>
  );
}
