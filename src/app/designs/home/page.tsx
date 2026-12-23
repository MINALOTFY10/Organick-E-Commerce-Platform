import type { Metadata } from "next";
import { Rakkas, Tajawal } from "next/font/google";
import { getMakersDesign } from "@/lib/api/home-settings";
import { isMakersDesign } from "./_makers/designs";
import { OrderProvider } from "./_parts/order-provider";
import { Home } from "./home";

const rakkas = Rakkas({ subsets: ["latin", "arabic"], weight: "400", variable: "--font-rakkas" });
const tajawal = Tajawal({ subsets: ["latin", "arabic"], weight: ["500", "700", "800"], variable: "--font-tajawal" });

export const metadata: Metadata = { title: "Organick, breakfast wrapped your way" };

/** `?makers=Street` shows a design without choosing it. The admin page links to it. */
export default async function Page({ searchParams }: { searchParams: Promise<{ makers?: string | string[] }> }) {
  const { makers: preview } = await searchParams;
  const makers = isMakersDesign(preview) ? preview : await getMakersDesign();
  return <OrderProvider><Home makers={makers} fontClass={`${rakkas.variable} ${tajawal.variable}`} /></OrderProvider>;
}
