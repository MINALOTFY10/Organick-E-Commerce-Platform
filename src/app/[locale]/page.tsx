import type { Metadata } from "next";
import { pageLang } from "@/i18n/page-lang";
import { getHomeDesigns } from "@/lib/api/home-settings";
import { isBreadDesign } from "./_home/bread/designs";
import { isKitchenDesign } from "./_home/kitchen/designs";
import { isMakersDesign } from "./_home/makers/designs";
import { isOrangesDesign } from "./_home/oranges/designs";
import { Home } from "./_home/home";

type Param = string | string[] | undefined;

type Props = { params: Promise<{ locale: string }>; searchParams: Promise<{ makers?: Param; oranges?: Param; kitchen?: Param; bread?: Param }> };

/** The one address for search engines. A preview such as `?makers=Street` is not a page of its own. */
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { alternates: { canonical: `/${await pageLang(params)}` } };
}

/** `?makers=Street`, `?oranges=Heap`, `?kitchen=List` or `?bread=Oven` shows a design without choosing it. The admin page links to it. */
export default async function Page({ params, searchParams }: Props) {
  await pageLang(params);
  const [preview, chosen] = await Promise.all([searchParams, getHomeDesigns()]);
  const makers = isMakersDesign(preview.makers) ? preview.makers : chosen.makers;
  const oranges = isOrangesDesign(preview.oranges) ? preview.oranges : chosen.oranges;
  const kitchen = isKitchenDesign(preview.kitchen) ? preview.kitchen : chosen.kitchen;
  const bread = isBreadDesign(preview.bread) ? preview.bread : chosen.bread;
  return <Home makers={makers} oranges={oranges} kitchen={kitchen} bread={bread} />;
}
