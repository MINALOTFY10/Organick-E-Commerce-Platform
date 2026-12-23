import { Rakkas, Tajawal } from "next/font/google";
import { OrderProvider } from "../home/_parts/order-provider";
import { Lab } from "./lab";

/* THROWAWAY: three test versions of the orange season section, to choose one. */
const rakkas = Rakkas({ subsets: ["latin", "arabic"], weight: "400", variable: "--font-rakkas" });
const tajawal = Tajawal({ subsets: ["latin", "arabic"], weight: ["500", "700", "800"], variable: "--font-tajawal" });

export default async function Page({ searchParams }: { searchParams: Promise<{ v?: string }> }) {
  const { v } = await searchParams;
  return <OrderProvider><Lab version={v === "b" || v === "c" ? v : "a"} fontClass={`${rakkas.variable} ${tajawal.variable}`} /></OrderProvider>;
}
