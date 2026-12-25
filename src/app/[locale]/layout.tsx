import type { Metadata } from "next";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Rakkas, Tajawal } from "next/font/google";
import { notFound } from "next/navigation";
import { ShopFrame } from "@/components/shop/shop-frame";
import { routing } from "@/i18n/routing";
import "./shop.css";

const rakkas = Rakkas({ subsets: ["latin", "arabic"], weight: "400", variable: "--font-rakkas" });
const tajawal = Tajawal({ subsets: ["latin", "arabic"], weight: ["500", "700", "800"], variable: "--font-tajawal" });

type Props = LayoutProps<"/[locale]">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const say = await getTranslations({ locale, namespace: "page" });
  return {
    metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL ?? "http://localhost:3000"),
    title: { default: say("title"), template: `%s | ${say("name")}` },
    description: say("description"),
    icons: { icon: "/icon.svg" },
  };
}

/** The frame of the new shop, in Arabic or English. */
export default async function ShopLayout({ children, params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  return (
    <html lang={locale} dir={locale === "ar" ? "rtl" : "ltr"} className={`${rakkas.variable} ${tajawal.variable}`}>
      {/* Browser add-ons write their own attributes on the body before React starts. That is not our error */}
      <body suppressHydrationWarning>
        <NextIntlClientProvider><ShopFrame>{children}</ShopFrame></NextIntlClientProvider>
      </body>
    </html>
  );
}
