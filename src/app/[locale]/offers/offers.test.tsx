import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { BUILT_IN_SHELF, isOffer } from "@/lib/shop/shelf";
import { inShop } from "@/test/in-shop";
import { Offers } from "./_page/offers";

beforeEach(() => { vi.stubGlobal("matchMedia", () => ({ matches: true, addEventListener() {}, removeEventListener() {} })); });
afterEach(() => { cleanup(); vi.unstubAllGlobals(); });

describe("the page with all offers", () => {
  it("has every food that costs less today and nothing else, each with its old price", () => {
    render(inShop("en", <Offers shelf={BUILT_IN_SHELF} />));
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Cheaper today");
    const rows = screen.getAllByRole("listitem"), offers = BUILT_IN_SHELF.products.filter(isOffer);
    expect(rows).toHaveLength(offers.length);
    for (const { name, price, was } of offers) {
      const row = rows.find((one) => within(one).getByRole("heading").textContent!.startsWith(name.en))!;
      expect(row.textContent).toContain(`EGP ${price}`);
      // One time only, also in the row that is open
      expect(within(row).getAllByText(`EGP ${was}`)).toHaveLength(1);
    }
  });

  it("speaks Arabic", () => {
    render(inShop("ar", <Offers shelf={BUILT_IN_SHELF} />));
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("أرخص النهارده");
  });

  it("shows the way to all food on a day without offers", () => {
    render(inShop("en", <Offers shelf={{ ...BUILT_IN_SHELF, products: BUILT_IN_SHELF.products.map((one) => ({ ...one, was: undefined })) }} />));
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Nothing is cheaper today");
    expect(screen.getByRole("link", { name: "Show everything" }).getAttribute("href")).toBe("/en/products");
  });
});
