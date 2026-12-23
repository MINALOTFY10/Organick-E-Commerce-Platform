import type { Metadata } from "next";
import { Rakkas, Tajawal } from "next/font/google";
import { OrderProvider } from "./_parts/order-provider";
import { Home } from "./home";

const rakkas = Rakkas({ subsets: ["latin", "arabic"], weight: "400", variable: "--font-rakkas" });
const tajawal = Tajawal({ subsets: ["latin", "arabic"], weight: ["500", "700", "800"], variable: "--font-tajawal" });

export const metadata: Metadata = { title: "Organick, breakfast wrapped your way" };

export default function Page() {
  return <OrderProvider><Home fontClass={`${rakkas.variable} ${tajawal.variable}`} /></OrderProvider>;
}
