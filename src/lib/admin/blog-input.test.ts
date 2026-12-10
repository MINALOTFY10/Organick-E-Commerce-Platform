import { describe, expect, it } from "vitest";
import { toSections } from "./blog-input";

describe("toSections", () => {
  it("sends text sections without list items", () => {
    expect(toSections([{ type: "Paragraph", content: " Hello ", items: ["left over"] }])).toEqual([
      { type: "Paragraph", content: "Hello", items: [] },
    ]);
  });

  it("sends lists without text and drops empty items", () => {
    expect(toSections([{ type: "List", content: "left over", items: [" one ", "", "two"] }])).toEqual([
      { type: "List", content: null, items: ["one", "two"] },
    ]);
  });
});
