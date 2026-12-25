import type { MetadataRoute } from "next";
import { connection } from "next/server";
import { getProducts } from "@/lib/api/catalog";
import { getBlogPosts } from "@/lib/api/blog";
import { routing } from "@/i18n/routing";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? "http://localhost:3000";

/** The home page in each language. Search engines need every entry to name all of them. */
const HOME_PAGES = Object.fromEntries(routing.locales.map((language) => [language, `${BASE_URL}/${language}`]));

/** The API returns at most 100 products per page. */
async function getAllProducts() {
  const first = await getProducts({ page: 1, pageSize: 100 });
  const rest = await Promise.all(
    Array.from({ length: Math.max(0, first.totalPages - 1) }, (_, i) =>
      getProducts({ page: i + 2, pageSize: 100 }),
    ),
  );
  return [first, ...rest].flatMap((page) => page.products);
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  await connection();
  const staticRoutes: MetadataRoute.Sitemap = [
    ...Object.values(HOME_PAGES).map((url) => ({
      url,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 1.0,
      alternates: { languages: HOME_PAGES },
    })),
    {
      url: `${BASE_URL}/products`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/blog`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/about`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${BASE_URL}/service`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${BASE_URL}/contact`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.5,
    },
  ];

  // An unreachable API must not break the sitemap: the static pages are still listed.
  const [products, posts] = await Promise.all([
    getAllProducts().catch(() => []),
    getBlogPosts().catch(() => []),
  ]);

  const productRoutes: MetadataRoute.Sitemap = products.map((p) => ({
    url: `${BASE_URL}/products/${p.slug}`,
    lastModified: p.createdAt,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const blogRoutes: MetadataRoute.Sitemap = posts.map((b) => ({
    url: `${BASE_URL}/blog/${b.slug}`,
    lastModified: b.publishDate,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticRoutes, ...productRoutes, ...blogRoutes];
}
