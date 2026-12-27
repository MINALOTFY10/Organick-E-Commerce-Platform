import type { MetadataRoute } from "next";
import { connection } from "next/server";
import { getBlogPosts } from "@/lib/api/blog";
import { getShelf } from "@/lib/api/shelf";
import { SITE } from "@/lib/site";
import { routing } from "@/i18n/routing";

/** A page of the new shop, in each language. Search engines need every entry to name all of them. */
function inEachLanguage(path: string, rest: Pick<MetadataRoute.Sitemap[number], "changeFrequency" | "priority">): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(routing.locales.map((language) => [language, `${SITE}/${language}${path}`]));
  return Object.values(languages).map((url) => ({ url, ...rest, alternates: { languages } }));
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  await connection();
  const staticRoutes: MetadataRoute.Sitemap = [
    ...inEachLanguage("", { changeFrequency: "weekly", priority: 1.0 }),
    ...inEachLanguage("/products", { changeFrequency: "daily", priority: 0.9 }),
    {
      url: `${SITE}/blog`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${SITE}/about`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${SITE}/service`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${SITE}/contact`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.5,
    },
  ];

  // An unreachable API must not break the sitemap: the shelf is then the built-in one, and the static pages are still listed.
  const [{ products }, posts] = await Promise.all([getShelf(), getBlogPosts().catch(() => [])]);

  const productRoutes = products.flatMap(({ slug }) => inEachLanguage(`/products/${encodeURIComponent(slug)}`, { changeFrequency: "weekly", priority: 0.8 }));

  const blogRoutes: MetadataRoute.Sitemap = posts.map((b) => ({
    url: `${SITE}/blog/${b.slug}`,
    lastModified: b.publishDate,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticRoutes, ...productRoutes, ...blogRoutes];
}
