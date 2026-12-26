import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { inShop, withoutGoods } from "@/test/in-shop";
import { Bread } from "../bread/bread";
import { BREAD_DESIGNS } from "../bread/designs";
import { BREAD, ORANGES } from "./posters";
import { ORANGES_DESIGNS } from "../oranges/designs";
import { Oranges } from "../oranges/oranges";

describe.each([
  ...ORANGES_DESIGNS.map((design) => ({ name: `orange season (${design})`, section: <Oranges design={design} />, poster: ORANGES })),
  ...BREAD_DESIGNS.map((design) => ({ name: `bread by eight (${design})`, section: <Bread design={design} afterPink={false} />, poster: BREAD })),
])("the $name banner", ({ section, poster }) => {
  it("takes one with the star, and gives it back without losing the keyboard", () => {
    render(inShop("en", section));
    screen.getByRole("heading", { level: 2, name: poster.title.en });

    fireEvent.click(screen.getByRole("button", { name: new RegExp(poster.take.en) }));
    expect(screen.getByRole("status").textContent).toBe("1 in your order");

    fireEvent.click(screen.getByRole("button", { name: "Take one out" }));
    expect(screen.getByRole("status").textContent).toBe("");
    expect(document.activeElement).toBe(screen.getByRole("button", { name: new RegExp(poster.take.en) }));
  });

  it("says sold out on the star when there is no more", () => {
    render(inShop("en", section, { shop: withoutGoods(poster.slug) }));
    expect(screen.getByRole("button", { name: /^Sold out/ })).toBeDisabled();
  });
});
