import { describe, expect, it } from "vitest";
import { letterSize, linesOf } from "./giant-name";

describe("a giant name", () => {
  it("stands on more lines when it is long", () => {
    expect(linesOf("Whole wheat bread")).toEqual(["Whole wheat", "bread"]);
    expect(linesOf("Vanilla ice cream")).toEqual(["Vanilla ice", "cream"]);
    expect(linesOf("Mangoes")).toEqual(["Mangoes"]);
  });

  it("has smaller letters when a line is longer", () => expect(letterSize(["Strawberries"], "en")).toBeLessThan(letterSize(["Garlic"], "en")));
});
