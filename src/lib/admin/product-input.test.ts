import { describe, expect, it } from "vitest";
import { priceChanged, readProductInput, type ProductFormValues } from "./product-input";

const form: ProductFormValues = {
  name: "Broccoli",
  summary: "Fresh",
  description: "Fresh broccoli",
  categoryId: "c1",
  imageUrl: "https://example.test/broccoli.jpg",
  imageAltText: "",
  price: "20",
  salePrice: "0",
  stock: "7",
};

describe("readProductInput", () => {
  it("sends the price as the selling price when there is no sale", () => {
    const input = readProductInput(form);

    expect(input.pricing).toEqual({ price: 20, compareAtPrice: null });
    expect(input.stock).toBe(7);
  });

  it("sends the sale price as the selling price and the normal price as 'was'", () => {
    const input = readProductInput({ ...form, salePrice: "15.5" });

    expect(input.pricing).toEqual({ price: 15.5, compareAtPrice: 20 });
  });

  it("uses the name as the image description when none is stored", () => {
    expect(readProductInput(form).details.imageAltText).toBe("Broccoli");
    expect(readProductInput({ ...form, imageAltText: "A head of broccoli" }).details.imageAltText).toBe(
      "A head of broccoli",
    );
  });

  it.each([
    [{ name: " " }, "Please fill in every required field."],
    [{ imageUrl: "" }, "Please fill in every required field."],
    [{ price: "0" }, "The price must be more than 0."],
    [{ salePrice: "20" }, "The sale price must be lower than the price."],
    [{ stock: "-1" }, "Stock must be a whole number, 0 or more."],
    [{ stock: "1.5" }, "Stock must be a whole number, 0 or more."],
    [{ stock: "" }, "Stock must be a whole number, 0 or more."],
  ])("refuses %o before anything is saved", (change, message) => {
    expect(() => readProductInput({ ...form, ...change })).toThrow(message);
  });
});

describe("priceChanged", () => {
  it("is false when both prices are the same", () => {
    expect(priceChanged({ price: 20, compareAtPrice: null }, { price: 20, compareAtPrice: null })).toBe(false);
  });

  it("is true when a sale starts", () => {
    expect(priceChanged({ price: 20, compareAtPrice: null }, { price: 15, compareAtPrice: 20 })).toBe(true);
  });
});
