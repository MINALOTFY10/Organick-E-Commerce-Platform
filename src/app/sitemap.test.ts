// @vitest-environment node
import { beforeEach, describe, expect, it, vi } from "vitest";
import { getBlogPosts } from "@/lib/api/blog";
import { getShelf } from "@/lib/api/shelf";
import { BUILT_IN_SHELF } from "@/lib/shop/shelf";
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
  it("lists the home page, the products and each product in each language, and each entry names both", async () => {
    const all = await sitemap();
    for (const path of ["", "/products", "/products/mangoes"]) {
      const languages = { en: `${SITE}/en${path}`, ar: `${SITE}/ar${path}` };
      const entries = all.filter(({ url }) => url === languages.en || url === languages.ar);
      expect(entries, path).toHaveLength(2);
      for (const entry of entries) expect(entry.alternates?.languages).toEqual(languages);
    }
  });

  it("does not list an address without a language: it only sends people on", async () => {
    const urls = (await sitemap()).map((entry) => entry.url.replace(/\/$/, ""));
    for (const path of ["", "/products", "/products/mangoes"]) expect(urls).not.toContain(SITE + path);
  });

  it("still lists the other pages when the API does not answer", async () => {
    expect((await sitemap()).map((entry) => entry.url)).toEqual(expect.arrayContaining(["/blog", "/about", "/service", "/contact"].map((page) => SITE + page)));
  });
});
