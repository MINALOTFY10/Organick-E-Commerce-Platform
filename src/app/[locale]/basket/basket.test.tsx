import { cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { BasketServer, Line } from "@/components/shop/basket";
import type { Lang } from "@/lib/shop/lang";
import { BUILT_IN_SHELF } from "@/lib/shop/shelf";
import { inShop } from "@/test/in-shop";
import { Basket } from "./_page/basket";
import { LOOKS, type Look } from "./_page/looks";

const ORANGES: Line = { slug: "oranges", quantity: 4, price: 25, available: true };
const BREAD: Line = { slug: "whole-wheat-bread", quantity: 1, price: 45, available: false };
const HIDDEN: Line = { slug: "old-cheese", name: { en: "Old cheese", ar: "جبنة قديمة" }, quantity: 1, price: 80, available: false };

/** A shop that has these lines in the basket. */
function shopWith(...start: Line[]): BasketServer & { put: ReturnType<typeof vi.fn<BasketServer["put"]>> } {
  let lines = start;
  return {
    read: async () => lines,
    put: vi.fn<BasketServer["put"]>(async (slug, quantity) => {
      lines = lines.map((line) => (line.slug === slug ? { ...line, quantity } : line)).filter((line) => line.quantity > 0);
      return { lines, soldOut: false };
    }),
  };
}
const show = (server: BasketServer, look: Look = "Slip", lang: Lang = "en") => render(inShop(lang, <Basket shelf={BUILT_IN_SHELF} look={look} />, { server }));
const amount = (label: string) => within(screen.getByText(label, { selector: "dt" }).parentElement!).getByRole("definition").textContent;

beforeEach(() => sessionStorage.clear());
afterEach(cleanup);

describe.each(LOOKS)("the basket: %s", (look) => {
  it("shows the food, what it costs with the delivery, and the way to the checkout", async () => {
    show(shopWith(ORANGES), look);
    expect(await screen.findByRole("heading", { level: 2, name: /^Oranges/ })).toBeTruthy();
    expect([amount("Food"), amount("Total")]).toEqual(["EGP 100", "EGP 125"]);
    expect(screen.getByRole("link", { name: "Order it" }).getAttribute("href")).toBe("/en/checkout");
  });

  it("changes an amount, and the last one takes the food out", async () => {
    show(shopWith({ ...ORANGES, quantity: 3 }), look);
    fireEvent.click(await screen.findByRole("button", { name: /^One more: Oranges|^Add to basket: Oranges/ }));
    expect(amount("Food")).toBe("EGP 100");
    for (let i = 0; i < 4; i++) fireEvent.click(screen.getByRole("button", { name: /^One less: Oranges/ }));
    expect(await screen.findByRole("heading", { level: 1, name: "Nothing in here yet" })).toBeTruthy();
  });

  it("does not order gone food: it costs nothing, and one press takes it out", async () => {
    const server = shopWith(ORANGES, BREAD, HIDDEN);
    show(server, look);
    expect(await screen.findByRole("heading", { level: 2, name: /^Old cheese/ })).toBeTruthy();
    expect(amount("Food")).toBe("EGP 100");
    expect(screen.queryByRole("link", { name: "Order it" })).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Take it out" }));
    await waitFor(() => expect(server.put.mock.calls).toEqual([["whole-wheat-bread", 0], ["old-cheese", 0]]));
    expect(await screen.findByRole("link", { name: "Order it" })).toBeTruthy();
  });

  it("says what a small order still needs", async () => {
    show(shopWith({ ...ORANGES, quantity: 1 }), look);
    expect(await screen.findByText("EGP 35 more")).toBeTruthy();
    expect(screen.queryByRole("link", { name: "Order it" })).toBeNull();
    expect(screen.getByRole("link", { name: "Add something" }).getAttribute("href")).toBe("/en/products");
  });
});

describe("no food on the page", () => {
  it("only says that the basket is empty after the shop said so", async () => {
    show(shopWith());
    expect(screen.queryByText("Nothing in here yet")).toBeNull();
    expect(await screen.findByText("Nothing in here yet")).toBeTruthy();
  });

  it("says that the shop does not answer, and asks again", async () => {
    const read = vi.fn<BasketServer["read"]>().mockRejectedValueOnce(new Error("no connection")).mockResolvedValue([ORANGES]);
    show({ ...shopWith(), read });
    fireEvent.click(await screen.findByRole("button", { name: "Try again" }));
    expect(await screen.findByRole("heading", { level: 2, name: /^Oranges/ })).toBeTruthy();
  });

  it("speaks Arabic", async () => {
    show(shopWith(ORANGES), "Slip", "ar");
    expect(await screen.findByRole("heading", { level: 2, name: /^برتقال/ })).toBeTruthy();
    expect(amount("المجموع")).toBe("١٢٥ ج.م");
  });
});
