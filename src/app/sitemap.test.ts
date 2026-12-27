// @vitest-environment node
import { beforeEach, describe, expect, it, vi } from "vitest";
import { getBlogPosts } from "@/lib/api/blog";
import { getShelf } from "@/lib/api/shelf";
import { MAKERS } from "@/lib/shop/makers";
import { BUILT_IN_SHELF } from "@/lib/shop/shelf";
import type Blog from "@/types/blog";
import sitemap from "./sitemap";

const SITE = vi.hoisted(() => (process.env.NEXT_PUBLIC_BASE_URL = "https://shop.example.test"));

vi.mock("next/server", () => ({ connection: async () => {} }));
vi.mock("@/lib/api/shelf", () => ({ getShelf: vi.fn() }));
vi.mock("@/lib/api/blog", () => ({ getBlogPosts: vi.fn() }));

beforeEach(() => {
  vi.mocked(getShelf).mockResolvedValue(BUILT_IN_SHELF);
  vi.mocked(getBlogPosts).mockRejectedValue(new Error("asleep"));
});

describe("the sitemap", () => {
  it("lists every kind of page in each language, and each entry names both", async () => {
    vi.mocked(getBlogPosts).mockResolvedValue([{ slug: "one-pot", publishDate: "2026-11-02" } as Blog]);
    const all = await sitemap();
    for (const path of ["", "/products", "/products/mangoes", "/makers", ...Object.keys(MAKERS).map((id) => `/makers/${id}`), "/blog", "/blog/one-pot", "/contact", "/offers", "/privacy", "/terms"]) {
      const languages = { en: `${SITE}/en${path}`, ar: `${SITE}/ar${path}` };
      const entries = all.filter(({ url }) => url === languages.en || url === languages.ar);
      expect(entries, path).toHaveLength(2);
      for (const entry of entries) expect(entry.alternates?.languages).toEqual(languages);
    }
  });

  it("does not list an address without a language: it only sends people on", async () => {
    const urls = (await sitemap()).map((entry) => entry.url.replace(/\/$/, ""));
    for (const path of ["", "/products", "/products/mangoes", "/blog", "/about", "/service", "/contact"]) expect(urls).not.toContain(SITE + path);
  });

  it("gives a date only to a post, because only that date is known", async () => {
    vi.mocked(getBlogPosts).mockResolvedValue([{ slug: "one-pot", publishDate: "2026-11-02" } as Blog]);
    const dated = (await sitemap()).filter((entry) => entry.lastModified);
    expect(dated.map((entry) => [entry.url, entry.lastModified])).toEqual(["en", "ar"].map((lang) => [`${SITE}/${lang}/blog/one-pot`, "2026-11-02"]));
  });

  it("still lists the other pages when the API does not answer", async () => {
    expect((await sitemap()).map((entry) => entry.url)).toEqual(expect.arrayContaining(["/makers", "/blog", "/contact"].map((page) => `${SITE}/ar${page}`)));
  });
});
