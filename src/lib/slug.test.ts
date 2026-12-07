import { describe, expect, it } from "vitest";
import { slugify } from "./slug";

describe("slugify", () => {
  it("makes a lowercase, hyphenated slug the API accepts", () => {
    expect(slugify("  Fresh Organic Broccoli (500g)! ")).toBe("fresh-organic-broccoli-500g");
  });

  it("drops accents instead of dropping the letter", () => {
    expect(slugify("Crème Brûlée")).toBe("creme-brulee");
  });

  it("returns an empty string when there is nothing to build a slug from", () => {
    expect(slugify("!!!")).toBe("");
  });
});
