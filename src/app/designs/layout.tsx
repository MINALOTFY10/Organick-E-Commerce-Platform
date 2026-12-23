import type { Metadata } from "next";
import { cookies } from "next/headers";
import "./designs.css";
import { LANG_COOKIE, type Lang } from "./_shared/lang";
import { ShopProvider } from "./_shared/shop-provider";

export const metadata: Metadata = {
  title: "Design previews",
  robots: { index: false, follow: false },
};

export default async function DesignsLayout({ children }: { children: React.ReactNode }) {
  const lang: Lang = (await cookies()).get(LANG_COOKIE)?.value === "ar" ? "ar" : "en";

  return <ShopProvider initialLang={lang}>{children}</ShopProvider>;
}
