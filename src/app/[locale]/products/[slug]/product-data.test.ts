import { describe, expect, it } from "vitest";
import { BUILT_IN_SHELF, type ShelfProduct } from "@/lib/shop/shelf";
import { asScript, productData } from "./product-data";

const mangoes = BUILT_IN_SHELF.products.find(({ slug }) => slug === "mangoes")!;

describe("what search engines read about a product", () => {
  it("is in the language of the page, with the price of today", () => {
    const data = productData(mangoes, "ar");
    expect(data.name).toBe("مانجو");
    expect(data.offers).toMatchObject({ price: 75, priceCurrency: "EGP", availability: "https://schema.org/InStock" });
    expect(data.offers.url).toMatch(/^https?:\/\/.+\/ar\/products\/mangoes$/);
    expect(data.image).toMatch(/^https:\/\/images\.unsplash\.com\/.+w=1200/);
  });

  it("says when it is sold out", () => expect(productData({ ...mangoes, soldOut: true }, "en").offers.availability).toBe("https://schema.org/OutOfStock"));

  it("uses the shop's own photo when there is no other, or none", () => {
    const own: ShelfProduct = { ...mangoes, slug: "new-one", image: "https://example.test/jar.png" };
    expect(productData(own, "en").image).toBe("https://example.test/jar.png");
    expect(productData({ ...own, image: undefined }, "en").image).toBeUndefined();
  });

  it("cannot end its own script", () => {
    const text = asScript(productData({ ...mangoes, name: { en: "</script><b>", ar: "" } }, "en"));
    expect(text).not.toContain("<");
    expect(JSON.parse(text).name).toBe("</script><b>");
  });
});
