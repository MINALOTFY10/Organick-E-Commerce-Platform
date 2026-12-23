import type { Metadata } from "next";
import { Aref_Ruqaa, Rakkas, Tajawal } from "next/font/google";
import { Sheet } from "../_shared/sheet";
import { FACTS } from "./facts";
import { Banner, Home } from "./home";

const rakkas = Rakkas({ subsets: ["latin", "arabic"], weight: "400", variable: "--font-rakkas" });
const ruqaa = Aref_Ruqaa({ subsets: ["latin", "arabic"], weight: "700", variable: "--font-ruqaa" });
const tajawal = Tajawal({ subsets: ["latin", "arabic"], weight: ["500", "700"], variable: "--font-tajawal" });

export const metadata: Metadata = { title: FACTS.name };

export default function Page() {
  return <Sheet facts={FACTS} fontClass={`${rakkas.variable} ${ruqaa.variable} ${tajawal.variable}`} banner={(lang) => <Banner lang={lang} />} home={(lang) => <Home lang={lang} />} />;
}
