// @vitest-environment node
import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { sharing } from "./share";

describe("what WhatsApp and Facebook show of a link", () => {
  it.each([["en", "en_US", "ar_EG"], ["ar", "ar_EG", "en_US"]] as const)("is a picture in the language of the page (%s)", (lang, locale, other) => {
    const { openGraph, twitter } = sharing(lang);
    expect(openGraph).toMatchObject({ siteName: "Organick", type: "website", locale, alternateLocale: other });
    expect(openGraph.images).toEqual([expect.objectContaining({ url: `/share/${lang}.jpg`, width: 1200, height: 630 })]);
    expect(existsSync(`public/share/${lang}.jpg`)).toBe(true);
    expect(twitter.card).toBe("summary_large_image");
  });

  it("can be the photo of the page itself", () => {
    const { openGraph } = sharing("en", { url: "https://images.example/oranges.jpg", alt: "Oranges" });
    expect(openGraph.images).toEqual([{ url: "https://images.example/oranges.jpg", alt: "Oranges" }]);
  });

  it("stays with the picture of the shop when a page has no photo", () => {
    expect(sharing("ar", undefined).openGraph.images[0].url).toBe("/share/ar.jpg");
  });
});
