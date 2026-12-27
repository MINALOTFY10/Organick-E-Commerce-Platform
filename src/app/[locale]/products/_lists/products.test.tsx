import { cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { Lang } from "@/lib/shop/lang";
import { FOOD_PHOTOS } from "@/lib/shop/food-photos";
import { BUILT_IN_SHELF, type Shelf } from "@/lib/shop/shelf";
import { inShop } from "@/test/in-shop";
import { LISTS, type Looks } from "../_parts/looks";
import { ProductPage } from "../_pages/product-page";
import { Products } from "./products";

vi.mock("next/navigation", async (original) => ({
  ...(await original<typeof import("next/navigation")>()),
  useSearchParams: () => new URLSearchParams(window.location.search),
  usePathname: () => "/en/products",
}));

class Watch { observe() {} disconnect() {} }

beforeEach(() => vi.stubGlobal("IntersectionObserver", Watch));
afterEach(() => {
  cleanup();
  window.history.replaceState(null, "", "/en/products");
  vi.unstubAllGlobals();
});

const show = (list: Looks["list"], lang: Lang = "en", shelf: Shelf = BUILT_IN_SHELF) => render(inShop(lang, <Products shelf={shelf} looks={{ list, page: "Full" }} />));
const names = () => screen.queryAllByRole("heading", { level: 3 }).map((one) => one.textContent!.trim());
const line = () => screen.getByRole("textbox");

describe.each(LISTS)("the list %s", (list) => {
  it("shows everything first, in groups", () => {
    show(list);
    expect(names()).toHaveLength(36);
    expect(screen.getAllByRole("heading", { level: 2 })).toHaveLength(9);
  });

  it("finds food while you write, and says how much it found", async () => {
    show(list);
    fireEvent.change(line(), { target: { value: "strawberry" } });
    await waitFor(() => expect(names()).toEqual(["Strawberries", "Strawberry jam"]));
    expect(screen.getAllByRole("status")[0].textContent).toBe("2 things");
    expect(window.location.search).toContain("q=strawberry");
  });

  it("finds Arabic names, also with another letter form", async () => {
    show(list, "ar");
    fireEvent.change(line(), { target: { value: "فراوله" } });
    await waitFor(() => expect(names()).toEqual(["فراولة", "مربى فراولة"]));
    expect(screen.getAllByRole("status")[0].textContent).toBe("حاجتين");
  });

  it("begins with the search in the address", () => {
    window.history.replaceState(null, "", "/en/products?q=egg&in=dairy-and-eggs");
    show(list);
    expect(names()).toHaveLength(5);
    expect(screen.getByRole("button", { name: "Dairy and eggs" }).getAttribute("aria-pressed")).toBe("true");
  });

  it("does not leave you alone when nothing fits", async () => {
    show(list);
    fireEvent.change(line(), { target: { value: "kushari" } });
    fireEvent.click(await screen.findByRole("button", { name: "Show everything" }));
    await waitFor(() => expect(names()).toHaveLength(36));
  });

  it("has one button that puts each food in the order", async () => {
    window.history.replaceState(null, "", "/en/products?q=garlic");
    show(list);
    const group = screen.getByRole("group", { name: "Garlic" });
    fireEvent.click(within(group).getByRole("button"));
    expect(await within(group).findByRole("button", { name: "One less: Garlic" })).toBeTruthy();
  });

  it("does not sell what is sold out", () => {
    const products = BUILT_IN_SHELF.products.map((one) => ({ ...one, soldOut: true }));
    window.history.replaceState(null, "", "/en/products?q=garlic");
    show(list, "en", { ...BUILT_IN_SHELF, products });
    expect(within(screen.getByRole("group", { name: "Garlic" })).getByText("Sold out")).toBeTruthy();
  });
});

it("a stall keeps the photo in front until the next one is there", () => {
  window.history.replaceState(null, "", "/en/products?in=fruit");
  const { container } = show("Stalls");
  const food = BUILT_IN_SHELF.products.filter(({ category }) => category === "fruit").map(({ slug }) => FOOD_PHOTOS[slug].id);
  const photos = () => [...container.querySelectorAll("img")].map((one) => food.find((id) => one.src.includes(id))).filter(Boolean);
  const [first, ...rest] = photos();
  expect(rest).toEqual([]);
  // Pointing at a line makes its photo ready
  fireEvent.pointerEnter(screen.getByRole("button", { name: "Mangoes" }));
  expect(photos()).toHaveLength(2);
  fireEvent.click(screen.getByRole("button", { name: "Oranges" }));
  expect(photos()).toHaveLength(3);
  expect(photos()).toContain(first);
  expect(screen.getByRole("button", { name: "Oranges" }).getAttribute("aria-expanded")).toBe("true");
});

describe.each(["Full", "Half"] as const)("the page %s", (page) => {
  const open = (slug: string, lang: Lang = "en") => {
    const product = BUILT_IN_SHELF.products.find((one) => one.slug === slug)!;
    return render(inShop(lang, <ProductPage product={{ ...product, maker: "farid" }} shelf={BUILT_IN_SHELF} looks={{ list: "Wall", page }} />));
  };

  it("says what it is, what it costs, who makes it and when it comes", () => {
    open("mangoes");
    expect(screen.getByRole("heading", { level: 1 }).textContent!.trim()).toBe("Mangoes");
    const facts = screen.getAllByRole("definition").map((one) => one.textContent);
    expect(facts).toEqual(["EGP 75 was EGP 90", "1 kg", "Farid and Sons, Nubaria", "Dokki, 25 min"]);
  });

  it("puts it in the order", async () => {
    open("mangoes");
    fireEvent.click(screen.getByRole("button", { name: "Put it in my basket" }));
    expect((await screen.findAllByRole("button", { name: "One less: Mangoes" })).length).toBeGreaterThan(0);
  });

  it("shows other food of the same kind, and not itself", () => {
    open("mangoes", "ar");
    expect(screen.getByRole("heading", { level: 2 }).textContent).toBe("فاكهة كمان");
    expect(names()).toHaveLength(3);
    expect(names()).not.toContain("مانجو");
  });
});
