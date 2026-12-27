import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { PRODUCTS } from "@/lib/shop/catalog";
import { inShop, withoutGoods } from "@/test/in-shop";
import { BREAD, ORANGES } from "../banner/posters";
import { JOIN, SHEET_RIM, tornSheet } from "@/components/paper/torn";
import { isKitchenDesign, KITCHEN_DESIGNS, type KitchenDesign } from "./designs";
import { FOODS, foodOf, type FoodSlug } from "./foods";
import { Kitchen } from "./kitchen";
import { ITEMS } from "./list";
import { SHEETS } from "./sheets";
import { CRATES } from "./words";

const show = (design: KitchenDesign) =>
  render(inShop("en", <Kitchen design={design} />));

const SLUGS = Object.keys(FOODS) as FoodSlug[];
const PLACES: Record<KitchenDesign, { slug: FoodSlug; front: string[] }[]> = { Words: CRATES, List: ITEMS, Sheets: SHEETS };

describe.each(KITCHEN_DESIGNS)("the %s design", (design) => {
  it("shows the title and the ten products", () => {
    show(design);
    screen.getByRole("heading", { level: 2, name: "And for the kitchen" });
    expect(screen.getAllByRole("heading", { level: 3 })).toHaveLength(SLUGS.length);
    expect(PLACES[design].map(({ slug }) => slug).toSorted()).toEqual(SLUGS.toSorted());
  });

  it("has a way to all the food", () => {
    show(design);
    expect(screen.getByRole("link", { name: "All our food" })).toHaveAttribute("href", "/en/products");
  });

  it("shows the price of the shop, and no plus on what is sold out", () => {
    const { goods } = withoutGoods("tomatoes");
    render(inShop("en", <Kitchen design={design} />, { shop: { goods: { ...goods!, "forest-honey": { ...goods!["forest-honey"], price: 199 } } } }));
    expect(document.body).toHaveTextContent("EGP 199");
    expect(screen.queryByRole("button", { name: /^Add to basket: Tomatoes/ })).toBeNull();
    expect(screen.getByRole("group", { name: "Tomatoes" })).toHaveTextContent("Sold out");
  });

  it("takes one, and gives it back without losing the keyboard", () => {
    show(design);
    const take = () => screen.getByRole("button", { name: /^Add to basket: Raw honey/ });

    fireEvent.click(take());
    screen.getByRole("button", { name: /^One more: Raw honey/ });

    fireEvent.click(screen.getByRole("button", { name: "One less: Raw honey" }));
    expect(document.activeElement).toBe(take());
  });

  it("lifts only food that has an outline", () => {
    for (const { slug, front } of PLACES[design]) for (const name of front) expect(foodOf(slug).shapes[name], `${name} of ${slug}`).toMatch(/^M/);
  });
});

it("sells only products that exist, and not those of the banners", () => {
  for (const slug of SLUGS) {
    expect(PRODUCTS.map((product) => product.slug)).toContain(slug);
    expect([ORANGES.slug, BREAD.slug]).not.toContain(slug);
  }
});

it("leaves no hole in a row of crates, on a wide screen and on a phone", () => {
  const fills = (row: number, sizes: number[]) => sizes.reduce((filled, size) => {
    expect(filled + size).toBeLessThanOrEqual(row);
    return (filled + size) % row;
  }, 0);
  expect(fills(12, CRATES.map(({ columns }) => columns))).toBe(0);
  expect(fills(2, CRATES.map(({ half }) => (half ? 1 : 2)))).toBe(0);
});

/** Which places in a grid of `row` columns stand at the start and at the end of a row. The first place is 1. */
const sidesOf = (row: number, sizes: number[]) => {
  const ends = sizes.map((_, at) => at + 1).filter((at) => sizes.slice(0, at).reduce((sum, size) => sum + size, 0) % row === 0);
  return { starts: [1, ...ends.slice(0, -1).map((at) => at + 1)], ends };
};

it("knows which crates stand at the side of the page, because words.module.css counts them", () => {
  expect(sidesOf(12, CRATES.map(({ columns }) => columns))).toEqual({ starts: [1, 3, 6, 9], ends: [2, 5, 8, 10] });
  // On a phone all but every third begin a row, and all but the one before it end a row
  expect(sidesOf(2, CRATES.map(({ half }) => (half ? 1 : 2)))).toEqual({ starts: [1, 2, 4, 5, 7, 8, 10], ends: [1, 3, 4, 6, 7, 9, 10] });
});

it("knows which sheets stand at the side of the page, because sheets.module.css counts them", () => {
  // The title is the first place, so the first sheet is the second place
  expect(sidesOf(12, [4, ...SHEETS.map(({ beside }) => (beside ? 5 : 3))])).toEqual({ starts: [1, 4, 8], ends: [3, 7, 11] });
  expect(sidesOf(2, [2, ...SHEETS.map(({ beside }, at) => (beside || at === SHEETS.length - 1 ? 2 : 1))])).toEqual({ starts: [1, 2, 3, 5, 7, 9, 11], ends: [1, 2, 4, 6, 8, 10, 11] });
});

it("lets nothing show between two sheets, and no torn side at the side of the page", () => {
  /** How far each point is from the nearest side of its box, in pixels. */
  const insets = (edge: string) => [...edge.matchAll(/(?<![-\d.])(\d+\.\d)px(?!,)/g)].map(([, inset]) => Number(inset));
  const [join, out] = [JOIN["--join"], JOIN["--out"]].map(parseFloat);
  for (const seed of [2, ...CRATES.map((_, at) => at + 3)]) {
    expect(insets(tornSheet(seed)).length).toBeGreaterThan(100);
    expect(Math.max(...insets(tornSheet(seed)))).toBeLessThanOrEqual(join);
    expect(Math.max(...insets(tornSheet(seed + 28, SHEET_RIM)))).toBeLessThanOrEqual(join + out);
  }
});

it("shows the photo of the name you press in the list", () => {
  show("List");
  const pressed = () => screen.getAllByRole("button", { pressed: true }).map((button) => button.textContent);
  expect(pressed()).toEqual(["Tomatoes"]);

  fireEvent.click(screen.getByRole("button", { name: "Raw honey" }));

  expect(pressed()).toEqual(["Raw honey"]);
});

it("knows which designs exist", () => {
  expect(isKitchenDesign("Sheets")).toBe(true);
  expect(isKitchenDesign("Fridge")).toBe(false);
  expect(isKitchenDesign(undefined)).toBe(false);
});
