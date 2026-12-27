import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { SITE } from "@/lib/site";

/** Pages of one person. They have an address in each language, and an old one without. */
const PRIVATE = ["/account", "/checkout", "/thanks", "/unauthorized"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // Without a slash at the end: "/admin/" would leave out "/admin" itself
        disallow: ["/admin", "/api", ...["", ...routing.locales.map((language) => `/${language}`)].flatMap((start) => PRIVATE.map((page) => start + page))],
      },
    ],
    sitemap: `${SITE}/sitemap.xml`,
  };
}
