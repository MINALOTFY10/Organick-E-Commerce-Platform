import type { Metadata } from "next";
import { Alexandria, Rakkas } from "next/font/google";
import { Sheet } from "../_shared/sheet";
import { FACTS } from "./facts";
import { Banner, Home } from "./home";

const rakkas = Rakkas({ subsets: ["latin", "arabic"], weight: "400", variable: "--font-rakkas" });
const alexandria = Alexandria({ subsets: ["latin", "arabic"], variable: "--font-alexandria" });

export const metadata: Metadata = { title: FACTS.name };

export default function Page() {
  return <Sheet facts={FACTS} fontClass={`${rakkas.variable} ${alexandria.variable}`} banner={(lang) => <Banner lang={lang} />} home={(lang) => <Home lang={lang} />} />;
}
