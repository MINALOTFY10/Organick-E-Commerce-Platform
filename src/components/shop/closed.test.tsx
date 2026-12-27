import { act, cleanup, render, screen } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Thanks } from "@/app/[locale]/thanks/[order]/_page/thanks";
import { Checkout } from "@/app/[locale]/checkout/_page/checkout";
import { OrderPage } from "@/app/[locale]/account/orders/[order]/_page/order-page";
import { DeliveryMap } from "@/components/map/delivery-map";
import type { Lang } from "@/lib/shop/lang";
import { inShop } from "@/test/in-shop";
import { TopBar } from "./top-bar";

vi.mock("next/navigation", async (original) => ({ ...(await original<typeof import("next/navigation")>()), useRouter: () => ({ refresh: vi.fn(), push: vi.fn() }), usePathname: () => "/en", useSearchParams: () => new URLSearchParams() }));
vi.mock("@/actions/account-order-actions", () => ({ orderStatus: async () => null, cancelOrder: vi.fn() }));
vi.mock("@/actions/place-order", () => ({ placeOrder: vi.fn() }));

const hours = { opens: "08:00", closes: "00:00" };
const NIGHT = "2026-12-27T01:00:00Z", DAY = "2026-12-27T10:00:00Z"; // 3 at night and 12 at noon in Cairo
const order = { number: "OG-1", area: "dokki", street: "1 Tahrir Street", subtotal: 100, delivery: 25, lines: [] };
const show = (part: React.ReactNode, lang: Lang = "en") => { render(inShop(lang, part, { shop: { hours } })); act(() => { vi.advanceTimersByTime(50); }); };

beforeEach(() => {
  vi.stubGlobal("matchMedia", () => ({ matches: true }));
  vi.stubGlobal("IntersectionObserver", class { observe() {} disconnect() {} });
  vi.useFakeTimers({ now: new Date(NIGHT) });
});
afterEach(() => { cleanup(); vi.useRealTimers(); vi.unstubAllGlobals(); });

describe("a closed shop does not promise minutes", () => {
  it("says on the map from when it brings the food, and the star has that hour", () => {
    show(<DeliveryMap />);
    const title = screen.getByRole("heading", { level: 2 });
    expect(title.textContent).toBe("Dokki from 8 AM");
    expect(title.closest("section")!.querySelector("b")!.textContent).toBe("8");
  });

  it("says it in Arabic", () => {
    show(<DeliveryMap />, "ar");
    expect(screen.getByRole("heading", { level: 2 }).textContent).toBe("الدقي من ٨ الصبح");
  });

  it("says it in the top bar", () => {
    show(<TopBar />);
    expect(screen.getByRole("link", { name: /Dokki/ }).textContent).toContain("from 8 AM");
  });

  it("says it before the order is placed, and still takes the order", async () => {
    vi.useRealTimers();
    vi.useFakeTimers({ now: new Date(NIGHT), toFake: ["Date"] });
    const read = async () => [{ slug: "oranges", quantity: 4, price: 25, available: true }];
    render(inShop("en", <Checkout names={{ oranges: { en: "Oranges", ar: "برتقال" } }} addresses={[]} />, { shop: { hours }, server: { read, put: vi.fn() } }));
    expect(await screen.findByText("We are closed now")).toBeTruthy();
    expect(screen.getByText(/bring it after 8 AM/)).toBeTruthy();
    expect(screen.getByRole("button", { name: "Place the order" })).toBeEnabled();
  });

  it("says it after the order too", () => {
    show(<Thanks id="1" order={order} />);
    expect(screen.getByText(/We open at 8 AM/)).toBeTruthy();
  });

  it.each([["Pending", true], ["Confirmed", true], ["Shipped", false], ["Delivered", false]] as const)("an order that is %s: %s", (status, waits) => {
    show(<OrderPage id="1" status={status} title={{ en: status, ar: status }} at={DAY} note={null} order={order} food={[]} />);
    expect(Boolean(screen.queryByText(/We open at 8 AM/))).toBe(waits);
    // The driver is on the way already, so the time counts again
    if (status === "Shipped") expect(screen.getByRole("heading", { level: 2 }).textContent).toBe("Dokki in 25 minutes");
  });
});

describe("the clock", () => {
  it("moves on: an open page changes by itself when the shop opens", () => {
    show(<TopBar />);
    act(() => { vi.setSystemTime(new Date("2026-12-27T06:00:01Z")); vi.advanceTimersByTime(60_000); });
    expect(screen.getByRole("link", { name: /Dokki/ }).textContent).toContain("25 min");
  });

  it("is the one of the server while the page is made, so that the browser starts with the same words", () => {
    // The browser thinks it is night, but the server made the page when the shop was open
    expect(renderToString(inShop("en", <TopBar />, { shop: { hours }, open: true }))).toContain("25");
    expect(renderToString(inShop("en", <TopBar />, { shop: { hours }, open: false }))).toContain("from 8 AM");
  });
});
