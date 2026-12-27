import { describe, expect, it } from "vitest";
import { letterSize, linesOf, placesOf } from "./crates";

describe("the crates", () => {
  const counts = Array.from({ length: 24 }, (_, i) => i + 1);

  it.each(counts)("fill every row, with %i crates", (count) => {
    const places = placesOf(count);
    expect(places).toHaveLength(count);
    expect(places.reduce((sum, { columns }) => sum + columns, 0) % 12).toBe(0);
    // On a phone a half crate always has another half next to it
    for (let at = 0; at < count; at += places[at].half ? 2 : 1) if (places[at].half) expect(places[at + 1]?.half).toBe(true);
  });

  it("know which of them lie under the paper of a title", () => {
    const places = placesOf(5);
    expect(places.map(({ first }) => first.wide)).toEqual([true, true, false, false, false]);
    expect(places.map(({ last }) => last.wide)).toEqual([false, false, true, true, true]);
    expect(places.map(({ half }) => half)).toEqual([false, true, true, true, true]);
    expect(places.map(({ last }) => last.phone)).toEqual([false, false, false, true, true]);
  });

  it("put a long name on more lines", () => {
    expect(linesOf("Whole wheat bread")).toEqual(["Whole wheat", "bread"]);
    expect(linesOf("Vanilla ice cream")).toEqual(["Vanilla ice", "cream"]);
    expect(linesOf("Mangoes")).toEqual(["Mangoes"]);
  });

  it("make the letters smaller for a longer line", () => expect(letterSize(["Strawberries"], "en")).toBeLessThan(letterSize(["Garlic"], "en")));
});
