import { describe, expect, it } from "vitest";
import { NOTHING_SAID } from "@/lib/shop/said";
import { BUILT_IN_SHELF, type ShelfProduct } from "@/lib/shop/shelf";
import { asScript, productData } from "./product-data";

const mangoes = BUILT_IN_SHELF.products.find(({ slug }) => slug === "mangoes")!;

describe("what search engines read about a product", () => {
  it("is in the language of the page, with the price of today", () => {
    const data = productData(mangoes, "ar", NOTHING_SAID);
    expect(data.name).toBe("مانجو");
    expect(data.offers).toMatchObject({ price: 75, priceCurrency: "EGP", availability: "https://schema.org/InStock" });
    expect(data.offers.url).toMatch(/^https?:\/\/.+\/ar\/products\/mangoes$/);
    expect(data.image).toMatch(/^https:\/\/images\.unsplash\.com\/.+w=1200/);
  });

  it("says when it is sold out", () => expect(productData({ ...mangoes, soldOut: true }, "en", NOTHING_SAID).offers.availability).toBe("https://schema.org/OutOfStock"));

  it("uses the shop's own photo when there is no other, or none", () => {
    const own: ShelfProduct = { ...mangoes, slug: "new-one", image: "https://example.test/jar.png" };
    expect(productData(own, "en", NOTHING_SAID).image).toBe("https://example.test/jar.png");
    expect(productData({ ...own, image: undefined }, "en", NOTHING_SAID).image).toBeUndefined();
  });

  it("tells the average only when somebody said something", () => {
    expect(productData(mangoes, "en", NOTHING_SAID).aggregateRating).toBeUndefined();
    expect(productData(mangoes, "en", { ...NOTHING_SAID, average: 4.5, count: 2 }).aggregateRating).toMatchObject({ ratingValue: 4.5, reviewCount: 2 });
  });

  it("cannot end its own script", () => {
    const text = asScript(productData({ ...mangoes, name: { en: "</script><b>", ar: "" } }, "en", NOTHING_SAID));
    expect(text).not.toContain("<");
    expect(JSON.parse(text).name).toBe("</script><b>");
  });
});
