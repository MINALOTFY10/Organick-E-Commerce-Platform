import { describe, expect, it } from "vitest";
import { MAX_PER_ITEM, setQuantity, summarise } from "./basket";
import { PRODUCTS, relatedTo } from "./catalog";
import { checkFields } from "./checkout-rules";
import { isOpenAt } from "./delivery";
import { browse, searchProducts } from "./search";

describe("basket", () => {
  it("adds delivery and reports what is missing from the minimum", () => {
    expect(summarise({ "natural-yogurt": 2 })).toMatchObject({ subtotal: 28, delivery: 25, total: 53, missing: 32, count: 2 });
  });

  it("charges nothing when empty and ignores unknown items", () => {
    expect(summarise({ nope: 3 })).toMatchObject({ total: 0, delivery: 0, count: 0 });
  });

  it("removes at zero and stops at the limit", () => {
    expect(setQuantity({ bananas: 1 }, "bananas", 0)).toEqual({});
    expect(setQuantity({}, "bananas", 500)).toEqual({ bananas: MAX_PER_ITEM });
  });
});

describe("search", () => {
  it("finds items in both languages", () => {
    expect(searchProducts("milk")[0].slug).toBe("fresh-cow-milk");
    expect(searchProducts("لبن")[0].slug).toBe("fresh-cow-milk");
  });

  it("accepts other forms of the same Arabic letter", () => {
    expect(searchProducts("زبده").map((item) => item.slug)).toContain("unsalted-butter");
  });

  it("filters offers and sorts by price", () => {
    const offers = browse({ query: "", category: "offers", sort: "low" });
    expect(offers.every((item) => item.was)).toBe(true);
    expect(offers[0].price).toBeLessThanOrEqual(offers[1].price);
  });
});

describe("checkout rules", () => {
  const good = { name: "Mona", phone: "٠١٠١٢٣٤٥٦٧٨", street: "9 Road 12", flat: "", note: "" };

  it("accepts Arabic digits in the phone number", () => expect(checkFields(good)).toEqual({}));
  it("names each problem", () => {
    expect(checkFields({ ...good, name: " ", phone: "0131234567", street: "" })).toEqual({
      name: "errorName", phone: "errorPhone", street: "errorStreet",
    });
  });
});

describe("demo data", () => {
  it("has unique addresses and offers that are cheaper than before", () => {
    expect(new Set(PRODUCTS.map((item) => item.slug)).size).toBe(PRODUCTS.length);
    expect(PRODUCTS.every((item) => !item.was || item.was > item.price)).toBe(true);
  });
  it("never suggests the product itself", () => {
    expect(relatedTo(PRODUCTS[0], 4)).not.toContain(PRODUCTS[0]);
  });
  it("is open from 8 until midnight", () => expect([7, 8, 23].map(isOpenAt)).toEqual([false, true, true]));
});
