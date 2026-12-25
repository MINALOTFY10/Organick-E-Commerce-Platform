import { describe, expect, it, vi } from "vitest";
import { generateMetadata } from "./page";

const visitor = vi.hoisted(() => ({ lang: "en" }));
vi.mock("next-intl/server", () => ({ getLocale: async () => visitor.lang }));

describe("an address that no page has", () => {
  // Next.js keeps a title of not-found.tsx only at the top of the app. Ours is under the language, so this page must give it.
  it.each([["en", "This page does not exist"], ["ar", "الصفحة دي مش موجودة"]])("says it on the tab of the browser too (%s)", async (lang, title) => {
    visitor.lang = lang;
    expect(await generateMetadata()).toEqual({ title });
  });
});
