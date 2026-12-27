import { expect, it } from "vitest";
import { PRODUCTS } from "./catalog";

it("has unique addresses, and offers that are cheaper than before", () => {
  expect(new Set(PRODUCTS.map(({ slug }) => slug)).size).toBe(PRODUCTS.length);
  expect(PRODUCTS.every(({ was, price }) => !was || was > price)).toBe(true);
});
