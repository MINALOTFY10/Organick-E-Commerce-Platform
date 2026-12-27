/** What WhatsApp, Facebook and others show of a link: https://ogp.me */

import type { Lang } from "@/lib/shop/lang";

const LOCALE: Record<Lang, string> = { en: "en_US", ar: "ar_EG" };

/** Drawn with docs/launch/tools/share-picture.mjs of the main project. */
const OURS: Record<Lang, SharePicture> = {
  en: { url: "/share/en.jpg", width: 1200, height: 630, alt: "Organick. Breakfast, wrapped your way: taameya, eggs or feteer." },
  ar: { url: "/share/ar.jpg", width: 1200, height: 630, alt: "أورجانيك. لفة فطار على مزاجك: طعمية أو بيض أو فطير." },
};

interface SharePicture { url: string; alt: string; width?: number; height?: number }

/** The title and the text are the ones of the page. Without its own `photo`, a page has the picture of the shop. */
export const sharing = (lang: Lang, photo?: SharePicture) => ({
  openGraph: { siteName: "Organick", type: "website" as const, locale: LOCALE[lang], alternateLocale: LOCALE[lang === "en" ? "ar" : "en"], images: [photo ?? OURS[lang]] },
  twitter: { card: "summary_large_image" as const },
});
