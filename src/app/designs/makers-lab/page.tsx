import { Rakkas, Tajawal } from "next/font/google";
import { OrderProvider } from "../home/_parts/order-provider";
import { Lab } from "./lab";

/* THROWAWAY: three test versions of the makers section, to choose one. */
const rakkas = Rakkas({ subsets: ["latin", "arabic"], weight: "400", variable: "--font-rakkas" });
const tajawal = Tajawal({ subsets: ["latin", "arabic"], weight: ["500", "700", "800"], variable: "--font-tajawal" });

export default async function Page({ searchParams }: { searchParams: Promise<{ v?: string }> }) {
  const { v } = await searchParams;
  const version = v === "b" || v === "c" ? v : "a";
  return <OrderProvider><Lab key={version} version={version} fontClass={`${rakkas.variable} ${tajawal.variable}`} /></OrderProvider>;
}
