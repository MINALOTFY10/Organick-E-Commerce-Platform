import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { type OrderAnswer, placeOrder } from "@/actions/place-order";
import type { BasketServer, Line } from "@/components/shop/basket";
import { orderStore } from "@/components/shop/order-store";
import type { Address } from "@/lib/account/account";
import { inShop } from "@/test/in-shop";
import { Checkout } from "./_page/checkout";

const push = vi.hoisted(() => vi.fn());
vi.mock("@/actions/place-order", () => ({ placeOrder: vi.fn() }));
vi.mock("next/navigation", async (original) => ({ ...(await original<typeof import("next/navigation")>()), useRouter: () => ({ push }), usePathname: () => "/en/checkout" }));

const ORANGES: Line = { slug: "oranges", quantity: 4, price: 25, available: true };
const HOME: Address = { id: "a-home", fullName: "Mona", phone: "01012345678", line1: "9 Road 9", line2: null, city: "Maadi", governorate: "Greater Cairo", postalCode: null, isDefault: true, area: "maadi" };
const OLD: Address = { ...HOME, id: "a-old", line1: "1 Old street", city: "Cairo", isDefault: false, area: null };

const order = vi.mocked(placeOrder);
let read = vi.fn<BasketServer["read"]>();

async function show(addresses: Address[] = []) {
  render(inShop("en", <Checkout names={{ oranges: { en: "Oranges", ar: "برتقال" } }} addresses={addresses} />, { server: { read, put: vi.fn() } }));
  await screen.findByRole("button", { name: "Place the order" });
}
const write = (label: RegExp, value: string) => fireEvent.change(screen.getByLabelText(label), { target: { value } });
/** While an order is on its way, the button does nothing. */
const ready = () => waitFor(() => expect(screen.getByRole("button", { name: /Place the order/ }).getAttribute("aria-disabled")).toBeNull());
const press = () => fireEvent.click(screen.getByRole("button", { name: /Place the order/ }));
const sent = (at = 0) => Object.fromEntries(order.mock.calls[at][0]);
const title = () => screen.getByRole("heading", { level: 1 }).textContent;
function fillIn() {
  write(/^Your name/, "Mona Ali");
  write(/^Phone/, "٠١٠ ١٢٣٤ ٥٦٧٨");
  write(/^Area/, "zamalek");
  write(/^Street/, "9 Road 9, flat 4");
}

beforeEach(() => {
  sessionStorage.clear();
  orderStore.change((saved) => ({ ...saved, area: "dokki" }));
  order.mockReset().mockResolvedValue({ order: "o-1" });
  push.mockReset();
  read = vi.fn<BasketServer["read"]>(async () => [ORANGES]);
});
afterEach(cleanup);

describe("a new address", () => {
  it("marks what is missing, goes to the first one, and sends nothing", async () => {
    await show();
    press();
    expect(screen.getByText("Write your name")).toBeTruthy();
    expect(screen.getByText("Write a phone number of 11 digits")).toBeTruthy();
    expect(document.activeElement).toBe(screen.getByLabelText(/^Your name/));
    write(/^Your name/, "Mona Ali");
    expect(screen.queryByText("Write your name")).toBeNull();
    expect(order).not.toHaveBeenCalled();
  });

  it("orders, and goes to the page after it", async () => {
    await show();
    fillIn();
    write(/^A word for the driver/, "Ring twice");
    expect(title()).toBe("To Zamalek");
    press();
    await waitFor(() => expect(push).toHaveBeenCalledWith("/en/thanks/o-1"));
    expect(sent()).toEqual({ fullName: "Mona Ali", phone: "٠١٠ ١٢٣٤ ٥٦٧٨", area: "zamalek", street: "9 Road 9, flat 4", note: "Ring twice" });
  });

  it("orders one time, however often the visitor presses", async () => {
    let answer!: (value: OrderAnswer) => void;
    order.mockReturnValue(new Promise((resolve) => { answer = resolve; }));
    await show();
    fillIn();
    press();
    press();
    fireEvent.submit(document.querySelector("form")!);
    answer({ order: "o-1" });
    await waitFor(() => expect(push).toHaveBeenCalled());
    press();
    expect(order).toHaveBeenCalledOnce();
  });

  it("does not save the same address twice after a problem, but saves it again when it changed", async () => {
    order.mockResolvedValue({ problem: "changed", addressId: "a-new" });
    await show();
    fillIn();
    press();
    await screen.findByText("Your basket changed");
    await ready();
    press();
    await waitFor(() => expect(order).toHaveBeenCalledTimes(2));
    expect(sent(1)).toMatchObject({ addressId: "a-new" });
    expect(sent(1)).not.toHaveProperty("area");
    await waitFor(() => expect(read).toHaveBeenCalledTimes(3));
    await ready();
    write(/^Street/, "10 Road 9");
    press();
    await waitFor(() => expect(order).toHaveBeenCalledTimes(3));
    expect(sent(2)).not.toHaveProperty("addressId");
  });
});

describe("a saved address", () => {
  it("is ready to order to, with its own area", async () => {
    await show([HOME, OLD]);
    expect(title()).toBe("To Maadi");
    expect(screen.queryByLabelText(/^Area/)).toBeNull();
    press();
    await waitFor(() => expect(order).toHaveBeenCalled());
    expect(sent()).toEqual({ addressId: "a-home", note: "" });
  });

  it("asks for the area of an address from before the areas", async () => {
    await show([HOME, OLD]);
    fireEvent.click(screen.getByRole("radio", { name: "1 Old street" }));
    write(/^Area/, "giza");
    expect(title()).toBe("To Giza");
    press();
    await waitFor(() => expect(order).toHaveBeenCalled());
    expect(sent()).toEqual({ addressId: "a-old", area: "giza", note: "" });
  });

  it("can be another one, until there are ten", async () => {
    await show([HOME]);
    fireEvent.click(screen.getByRole("radio", { name: "Another address" }));
    expect(screen.getByLabelText(/^Street/)).toBeTruthy();
    cleanup();
    await show(Array.from({ length: 10 }, (_, at) => ({ ...HOME, id: `a-${at}`, line1: `House ${at}` })));
    expect(screen.queryByRole("radio", { name: "Another address" })).toBeNull();
  });
});

describe("when it does not work", () => {
  it.each([
    ["silent", "The shop does not answer", null],
    ["address", "We cannot use this address", null],
    ["signIn", "Please sign in again", "/login?callbackUrl=/en/checkout"],
    ["unsure", "We are not sure it arrived", "/account/orders"],
  ] as const)("%s: says it, and shows the way", async (problem, words, way) => {
    order.mockResolvedValue({ problem });
    await show([HOME]);
    press();
    expect(await screen.findByText(words)).toBeTruthy();
    expect(push).not.toHaveBeenCalled();
    if (way) expect(screen.getAllByRole("link").map((link) => link.getAttribute("href"))).toContain(way);
  });

  it("is not sure when the answer does not come back at all", async () => {
    order.mockRejectedValue(new Error("no connection"));
    await show([HOME]);
    press();
    expect(await screen.findByText("We are not sure it arrived")).toBeTruthy();
  });

  it("shows the empty basket and no form when there is nothing to order", async () => {
    read.mockResolvedValue([]);
    render(inShop("en", <Checkout names={{}} addresses={[HOME]} />, { server: { read, put: vi.fn() } }));
    expect(await screen.findByText("Nothing in here yet")).toBeTruthy();
    expect(screen.queryByRole("button", { name: "Place the order" })).toBeNull();
  });
});
