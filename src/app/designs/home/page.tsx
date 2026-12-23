import type { Metadata } from "next";
import { Rakkas, Tajawal } from "next/font/google";
import { getHomeDesigns } from "@/lib/api/home-settings";
import { isBreadDesign } from "./_bread/designs";
import { isKitchenDesign } from "./_kitchen/designs";
import { isMakersDesign } from "./_makers/designs";
import { isOrangesDesign } from "./_oranges/designs";
import { OrderProvider } from "./_parts/order-provider";
import { Home } from "./home";

const rakkas = Rakkas({ subsets: ["latin", "arabic"], weight: "400", variable: "--font-rakkas" });
const tajawal = Tajawal({ subsets: ["latin", "arabic"], weight: ["500", "700", "800"], variable: "--font-tajawal" });

export const metadata: Metadata = { title: "Organick, breakfast wrapped your way" };

type Param = string | string[] | undefined;

/** `?makers=Street`, `?oranges=Heap`, `?kitchen=List` or `?bread=Oven` shows a design without choosing it. The admin page links to it. */
export default async function Page({ searchParams }: { searchParams: Promise<{ makers?: Param; oranges?: Param; kitchen?: Param; bread?: Param }> }) {
  const [preview, chosen] = await Promise.all([searchParams, getHomeDesigns()]);
  const makers = isMakersDesign(preview.makers) ? preview.makers : chosen.makers;
  const oranges = isOrangesDesign(preview.oranges) ? preview.oranges : chosen.oranges;
  const kitchen = isKitchenDesign(preview.kitchen) ? preview.kitchen : chosen.kitchen;
  const bread = isBreadDesign(preview.bread) ? preview.bread : chosen.bread;
  return <OrderProvider><Home makers={makers} oranges={oranges} kitchen={kitchen} bread={bread} fontClass={`${rakkas.variable} ${tajawal.variable}`} /></OrderProvider>;
}
