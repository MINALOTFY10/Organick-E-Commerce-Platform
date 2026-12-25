// @vitest-environment node
import { beforeEach, describe, expect, it, vi } from "vitest";
import { getBlogPosts } from "@/lib/api/blog";
import { getProducts } from "@/lib/api/catalog";
import sitemap from "./sitemap";

const SITE = vi.hoisted(() => (process.env.NEXT_PUBLIC_BASE_URL = "https://shop.example.test"));

vi.mock("next/server", () => ({ connection: async () => {} }));
vi.mock("@/lib/api/catalog", () => ({ getProducts: vi.fn() }));
vi.mock("@/lib/api/blog", () => ({ getBlogPosts: vi.fn() }));

beforeEach(() => {
  vi.mocked(getProducts).mockRejectedValue(new Error("asleep"));
  vi.mocked(getBlogPosts).mockRejectedValue(new Error("asleep"));
});

describe("the sitemap", () => {
  it("lists the home page in each language, and each entry names both", async () => {
    const languages = { en: `${SITE}/en`, ar: `${SITE}/ar` };
    const home = (await sitemap()).filter((entry) => entry.alternates);
    expect(home.map((entry) => entry.url)).toEqual([languages.en, languages.ar]);
    for (const entry of home) expect(entry.alternates?.languages).toEqual(languages);
  });

  it("does not list the bare address: it only sends people on to a language", async () => {
    expect((await sitemap()).map((entry) => entry.url.replace(/\/$/, ""))).not.toContain(SITE);
  });

  it("still lists the other pages when the API does not answer", async () => {
    expect((await sitemap()).map((entry) => entry.url)).toEqual(expect.arrayContaining(["/products", "/blog", "/about", "/service", "/contact"].map((page) => SITE + page)));
  });
});
