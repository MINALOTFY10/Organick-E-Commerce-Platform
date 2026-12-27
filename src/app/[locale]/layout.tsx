import type { Metadata } from "next";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Rakkas, Tajawal } from "next/font/google";
import { ShopFrame } from "@/components/shop/shop-frame";
import { ShopProvider } from "@/components/shop/shop-provider";
import { routing } from "@/i18n/routing";
import { getShopData } from "@/lib/api/shop-data";
import { isOpen } from "@/lib/shop/hours";
import { sharing } from "@/lib/share";
import "./shop.css";

const rakkas = Rakkas({ subsets: ["latin", "arabic"], weight: "400", variable: "--font-rakkas" });
const tajawal = Tajawal({ subsets: ["latin", "arabic"], weight: ["500", "700", "800"], variable: "--font-tajawal" });

type Props = LayoutProps<"/[locale]">;

/** The frame has no page above it that could say "not found". So it takes an unknown language as English, and the page inside says it (see page-lang.ts). */
async function frameLang(params: Props["params"]) {
  const { locale } = await params;
  return hasLocale(routing.locales, locale) ? locale : routing.defaultLocale;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await frameLang(params);
  const say = await getTranslations({ locale, namespace: "page" });
  return {
    metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL ?? "http://localhost:3000"),
    title: { default: say("title"), template: `%s | ${say("name")}` },
    description: say("description"),
    icons: { icon: "/icon.svg" },
    ...sharing(locale),
  };
}

/** The frame of the new shop, in Arabic or English. */
export default async function ShopLayout({ children, params }: Props) {
  const locale = await frameLang(params);
  setRequestLocale(locale);
  const shop = await getShopData();
  return (
    <html lang={locale} dir={locale === "ar" ? "rtl" : "ltr"} className={`${rakkas.variable} ${tajawal.variable}`}>
      {/* Browser add-ons write their own attributes on the body before React starts. That is not our error */}
      <body suppressHydrationWarning>
        <NextIntlClientProvider><ShopProvider data={shop} open={isOpen(shop.hours)}><ShopFrame>{children}</ShopFrame></ShopProvider></NextIntlClientProvider>
      </body>
    </html>
  );
}
