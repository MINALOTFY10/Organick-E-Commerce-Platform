import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { inShop } from "@/test/in-shop";
import { orderStore } from "./order-store";
import { ShopFrame } from "./shop-frame";
import { useOrder } from "./use-order";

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

  it("goes to all the food, and says when you are there", () => {
    const { rerender } = render(inShop("ar", <ShopFrame>page</ShopFrame>));
    expect(goesTo("الأكل")).toBe("/ar/products");
    expect(screen.getByRole("link", { name: "الأكل" })).not.toHaveAttribute("aria-current");
    address.pathname = "/ar/products";
    rerender(inShop("ar", <ShopFrame>page</ShopFrame>));
    expect(screen.getByRole("link", { name: "الأكل" })).toHaveAttribute("aria-current", "page");
  });

  it("goes to the account, and says it when only a picture shows", () => {
    render(inShop("ar", <ShopFrame>page</ShopFrame>));
    expect(goesTo("حسابي")).toBe("/ar/account");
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

  const Take = () => { const { setQuantity } = useOrder(); return <button onClick={() => setQuantity("oranges", 3)}>take</button>; };
  const frame = <ShopFrame><Take /></ShopFrame>;
  const bar = () => screen.queryByLabelText("Your order");

  it("shows what the order costs only when there is something in it", () => {
    render(inShop("en", frame));
    expect(bar()).toBeNull();
    fireEvent.click(screen.getByText("take"));
    expect(bar()).toHaveTextContent("3EGP 75 plus EGP 25 delivery");
  });

  it("uses the fee and the minimum of the shop", () => {
    render(inShop("en", frame, { shop: { fee: 30, minimum: 100 } }));
    fireEvent.click(screen.getByText("take"));
    expect(bar()).toHaveTextContent("EGP 25 more to reach the minimum");
  });

  it("shows the basket that the shop remembers", async () => {
    const lines = [{ slug: "tomatoes", quantity: 2, price: 40, available: true }];
    render(inShop("en", frame, { server: { read: async () => lines, put: async () => ({ lines, soldOut: false }) } }));
    await waitFor(() => expect(bar()).toHaveTextContent("2EGP 80"));
  });

  it.each([
    ["there is no more left", async () => ({ lines: [], soldOut: true }), "There is no more of that left."],
    ["it could not be saved", async () => { throw new Error("no connection"); }, "We could not save that. Please try again."],
  ])("says it when %s, also when nothing else is in the order", async (_, put, words) => {
    render(inShop("en", frame, { server: { read: async () => [], put } }));
    fireEvent.click(screen.getByText("take"));
    await waitFor(() => expect(bar()).toHaveTextContent(words));
    expect(bar()!.textContent).toBe(words);
  });
});
