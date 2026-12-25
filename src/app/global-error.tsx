"use client";

import { Rakkas, Tajawal } from "next/font/google";
import { useSyncExternalStore } from "react";
import { BrokenPage, type BrokenProps, SAY } from "@/components/shop/broken-page";
import { HOME, linkClass } from "@/components/shop/lost-sheet";
import frame from "@/components/shop/shop-frame.module.css";
import "./[locale]/shop.css";

const rakkas = Rakkas({ subsets: ["latin", "arabic"], weight: "400", variable: "--font-rakkas" });
const tajawal = Tajawal({ subsets: ["latin", "arabic"], weight: ["500", "700", "800"], variable: "--font-tajawal" });

const never = () => () => {};
const langOfAddress = () => (window.location.pathname.split("/")[1] === "ar" ? "ar" : "en");

/**
 * A layout itself broke, so this page takes the place of everything, also of <html>.
 * The language comes from the address, and the link home is a plain one: it loads the shop from the start.
 */
export default function GlobalError(props: BrokenProps) {
  const lang = useSyncExternalStore(never, langOfAddress, () => "en" as const);
  return (
    <html lang={lang} dir={lang === "ar" ? "rtl" : "ltr"} className={`${rakkas.variable} ${tajawal.variable}`}>
      <body suppressHydrationWarning>
        <title>{SAY.title[lang]}</title>
        {/* No top bar and no footer: the sheet is the whole screen, and nothing lies over its foot */}
        <main className={frame.frame} style={{ "--screen": "100svh", "--lap": "0rem" } as React.CSSProperties}>
          <BrokenPage {...props} lang={lang}><a href={`/${lang}`} className={linkClass}>{HOME[lang]}</a></BrokenPage>
        </main>
      </body>
    </html>
  );
}
