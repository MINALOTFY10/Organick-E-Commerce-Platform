import type { MetadataRoute } from "next";
import { connection } from "next/server";
import { getBlogPosts } from "@/lib/api/blog";
import { getShelf } from "@/lib/api/shelf";
import { MAKERS } from "@/lib/shop/makers";
import { SITE } from "@/lib/site";
import { routing } from "@/i18n/routing";

type Entry = MetadataRoute.Sitemap[number];

/** A page of the shop, in each language. Search engines need every entry to name all of them. */
function inEachLanguage(path: string, rest: Pick<Entry, "changeFrequency" | "priority" | "lastModified">): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(routing.locales.map((language) => [language, `${SITE}/${language}${path}`]));
  return Object.values(languages).map((url) => ({ url, ...rest, alternates: { languages } }));
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  await connection();

  // An unreachable API must not break the sitemap: the shelf is then the built-in one, and only the posts are missing.
  const [{ products }, posts] = await Promise.all([getShelf(), getBlogPosts().catch(() => [])]);

  return [
    ...inEachLanguage("", { changeFrequency: "weekly", priority: 1 }),
    ...inEachLanguage("/products", { changeFrequency: "daily", priority: 0.9 }),
    ...products.flatMap(({ slug }) => inEachLanguage(`/products/${encodeURIComponent(slug)}`, { changeFrequency: "weekly", priority: 0.8 })),
    ...inEachLanguage("/offers", { changeFrequency: "daily", priority: 0.7 }),
    ...inEachLanguage("/makers", { changeFrequency: "monthly", priority: 0.7 }),
    ...Object.keys(MAKERS).flatMap((maker) => inEachLanguage(`/makers/${maker}`, { changeFrequency: "monthly", priority: 0.6 })),
    ...inEachLanguage("/blog", { changeFrequency: "weekly", priority: 0.7 }),
    // Only a post has a date that we know. Search engines stop trusting made-up ones
    ...posts.flatMap(({ slug, publishDate }) => inEachLanguage(`/blog/${encodeURIComponent(slug)}`, { lastModified: publishDate, changeFrequency: "monthly", priority: 0.6 })),
    ...inEachLanguage("/contact", { changeFrequency: "yearly", priority: 0.4 }),
    ...inEachLanguage("/privacy", { changeFrequency: "yearly", priority: 0.2 }),
    ...inEachLanguage("/terms", { changeFrequency: "yearly", priority: 0.2 }),
  ];
}
