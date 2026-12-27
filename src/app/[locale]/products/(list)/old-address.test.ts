import { describe, expect, it } from "vitest";
import { BUILT_IN_SHELF } from "@/lib/shop/shelf";
import { fromOldAddress } from "./old-address";

const now = (old: Parameters<typeof fromOldAddress>[0]) => fromOldAddress(old, BUILT_IN_SHELF);

describe("an address of the old shop", () => {
  it("keeps the words", () => expect(now({ search: " honey " })).toEqual({ q: "honey" }));
  it("finds the kind of food by its old name", () => {
    expect(now({ category: "Fruit" })).toEqual({ in: "fruit" });
    expect(now({ category: "Meat", search: "beef" })).toEqual({ q: "beef", in: "meat-and-fish" });
  });
  it("shows everything for a kind that is gone, or that is empty", () => {
    expect(now({ category: "Garden tools" })).toEqual({});
    expect(now({ category: "", search: "" })).toEqual({});
  });
  it("leaves a new address alone", () => expect(now({})).toBeNull());
});
