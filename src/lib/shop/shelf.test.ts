import { describe, expect, it } from "vitest";
import { BUILT_IN_SHELF, find, inGroups, OFFERS } from "./shelf";

const slugs = (wish: Parameters<typeof find>[1]) => find(BUILT_IN_SHELF, wish).map(({ slug }) => slug);

describe("looking for food", () => {
  it.each([
    ["tomato", "tomatoes"], ["طماطم", "tomatoes"], ["فراوله", "strawberries"], ["بصل احمر", "red-onions"],
    ["احمر بصل", "red-onions"], ["مَانْجُو", "mangoes"], ["  RED   onion ", "red-onions"],
  ])("finds %s", (words, slug) => expect(slugs({ words })).toContain(slug));

  it.each([["strawberry", "strawberries"], ["mango", "mangoes"], ["الطماطم", "tomatoes"], ["بيضة", "free-range-eggs"], ["lemons", undefined]])(
    "forgives the ending of %s", (words, slug) => expect(slugs({ words }).includes(slug!)).toBe(slug !== undefined));

  it("does not guess when the word itself is there", () => expect(slugs({ words: "peas" })).toEqual(["green-peas"]));

  it("needs every word", () => expect(slugs({ words: "فطار بيض" })).toEqual(["eggs-breakfast"]));

  it("finds the food of a category by its name", () => {
    expect(slugs({ words: "فاكهه" })).toEqual(slugs({ category: "fruit" }));
    expect(slugs({ category: "fruit" })).toHaveLength(7);
  });

  it("finds a name that starts with the words before one that only has them in it", () => {
    expect(slugs({ words: "butter" })[0]).toBe("unsalted-butter");
    expect(slugs({ words: "egg" })[0]).toBe("eggs-breakfast");
  });

  it("looks only in the chosen category", () => expect(slugs({ words: "strawberry", category: "pantry" })).toEqual(["strawberry-jam"]));

  it("shows everything when nothing is asked", () => expect(slugs({})).toHaveLength(36));

  it("knows what is cheaper today", () =>
    expect(slugs({ category: OFFERS }).sort()).toEqual(["bell-peppers", "free-range-eggs", "mangoes", "peanut-butter", "vanilla-ice-cream"]));

  it("can put the cheapest first", () => {
    const prices = find(BUILT_IN_SHELF, { category: "vegetables", cheapFirst: true }).map(({ price }) => price);
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
  });

  it("finds nothing for food that we do not sell", () => expect(slugs({ words: "كشري" })).toEqual([]));
});

describe("the groups", () => {
  it("keep the order of the shop and leave out the empty ones", () => {
    const groups = inGroups(BUILT_IN_SHELF, find(BUILT_IN_SHELF, { words: "strawberry" }));
    expect(groups.map(({ category }) => category.slug)).toEqual(["fruit", "pantry"]);
  });

  it("hold every product once", () =>
    expect(inGroups(BUILT_IN_SHELF, BUILT_IN_SHELF.products).flatMap(({ products }) => products)).toHaveLength(36));
});
