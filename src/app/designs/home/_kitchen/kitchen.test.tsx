import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { findProduct } from "../../_shared/catalog";
import { ShopProvider } from "../../_shared/shop-provider";
import { BREAD, ORANGES } from "../_banner/posters";
import { OrderProvider } from "../_parts/order-provider";
import { isKitchenDesign, KITCHEN_DESIGNS, type KitchenDesign } from "./designs";
import { FOODS, foodOf, type FoodSlug } from "./foods";
import { Kitchen } from "./kitchen";
import { ITEMS } from "./list";
import { SHEETS } from "./sheets";
import { CRATES } from "./words";

vi.mock("next/navigation", () => ({ useRouter: () => ({ refresh: vi.fn() }) }));

const show = (design: KitchenDesign) =>
  render(<ShopProvider initialLang="en"><OrderProvider><Kitchen design={design} /></OrderProvider></ShopProvider>);

const SLUGS = Object.keys(FOODS) as FoodSlug[];
const PLACES: Record<KitchenDesign, { slug: FoodSlug; front: string[] }[]> = { Words: CRATES, List: ITEMS, Sheets: SHEETS };

describe.each(KITCHEN_DESIGNS)("the %s design", (design) => {
  it("shows the title and the ten products", () => {
    show(design);
    screen.getByRole("heading", { level: 2, name: "And for the kitchen" });
    expect(screen.getAllByRole("heading", { level: 3 })).toHaveLength(SLUGS.length);
    expect(PLACES[design].map(({ slug }) => slug).toSorted()).toEqual(SLUGS.toSorted());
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
    expect(findProduct(slug), slug).toBeDefined();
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

it("begins a row of crates where words.module.css says so, because the names there keep the margin of the page", () => {
  const starts = (row: number, sizes: number[]) => sizes.map((_, at) => at + 1).filter((at) => sizes.slice(0, at - 1).reduce((sum, size) => sum + size, 0) % row === 0);
  // On a wide screen the first and every third crate. On a phone all but every third.
  expect(starts(12, CRATES.map(({ columns }) => columns))).toEqual([1, 3, 6, 9]);
  expect(starts(2, CRATES.map(({ half }) => (half ? 1 : 2)))).toEqual([1, 2, 4, 5, 7, 8, 10]);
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
