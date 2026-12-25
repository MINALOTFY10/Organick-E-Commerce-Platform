import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { inShop } from "@/test/in-shop";
import { orderStore } from "./order-store";
import { ShopFrame } from "./shop-frame";

const address = vi.hoisted(() => ({ pathname: "/en", query: "" }));
vi.mock("next/navigation", async (original) => ({
  ...(await original<typeof import("next/navigation")>()),
  usePathname: () => address.pathname,
  useSearchParams: () => new URLSearchParams(address.query),
}));

const goesTo = (name: RegExp | string) => screen.getByRole("link", { name }).getAttribute("href");

beforeEach(() => Object.assign(address, { pathname: "/en", query: "" }));

describe("the other language", () => {
  it("is the same page, with everything after the question mark", () => {
    Object.assign(address, { pathname: "/en/products/oranges", query: "sort=low&page=2" });
    render(inShop("en", <ShopFrame>page</ShopFrame>));
    expect(goesTo("العربية")).toBe("/ar/products/oranges?sort=low&page=2");
  });

  it("works from Arabic to English too", () => {
    address.pathname = "/ar";
    render(inShop("ar", <ShopFrame>page</ShopFrame>));
    expect(goesTo("English")).toBe("/en");
  });

  it("is written in its own language, so a screen reader says it well", () => {
    render(inShop("en", <ShopFrame>page</ShopFrame>));
    expect(screen.getByRole("link", { name: "العربية" })).toHaveAttribute("lang", "ar");
  });
});

describe("the top bar", () => {
  it("goes to the map on this page when the page is the home page", () => {
    render(inShop("en", <ShopFrame>page</ShopFrame>));
    expect(goesTo(/^Deliver to/)).toBe("#map");
  });

  it("goes to the map of the home page from every other page", () => {
    address.pathname = "/en/products";
    render(inShop("en", <ShopFrame>page</ShopFrame>));
    expect(goesTo(/^Deliver to/)).toBe("/en#map");
    expect(goesTo("Organick")).toBe("/en");
  });

  it("shows the area of the order", () => {
    const shop = inShop("ar", <ShopFrame>page</ShopFrame>);
    orderStore.change((order) => ({ ...order, area: "maadi" }));
    render(shop);
    expect(screen.getByRole("link", { name: /^التوصيل إلى: المعادي/ })).toBeInTheDocument();
  });
});

describe("the frame", () => {
  it("lets the keyboard jump over the top bar, first of all", () => {
    render(inShop("en", <ShopFrame><h1>The page</h1></ShopFrame>));
    const [first] = screen.getAllByRole("link");
    expect(first).toHaveTextContent("Go to the content");
    expect(document.querySelector(first.getAttribute("href")!)).toBe(screen.getByRole("main"));
  });

  it("shows what the order costs only when there is something in it", () => {
    render(inShop("en", <ShopFrame><button onClick={() => orderStore.change((order) => ({ ...order, wraps: [65] }))}>take</button></ShopFrame>));
    expect(screen.queryByLabelText("Your order")).toBeNull();
    fireEvent.click(screen.getByText("take"));
    expect(screen.getByLabelText("Your order")).toHaveTextContent("EGP 65");
  });
});
