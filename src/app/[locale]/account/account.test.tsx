import { cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cancelOrder, reorderItems } from "@/actions/account-order-actions";
import { deleteAddressAction, saveAddressAction, setDefaultAddressAction } from "@/actions/address-actions";
import { changePasswordAction, signOutAction } from "@/actions/auth-actions";
import { setFavourite } from "@/actions/favourite-actions";
import { updateNameAction } from "@/actions/profile-actions";
import type { Address } from "@/lib/account/account";
import type { PastOrder } from "@/lib/account/past-orders";
import type { Lang } from "@/lib/shop/lang";
import { BUILT_IN_SHELF } from "@/lib/shop/shelf";
import { inShop } from "@/test/in-shop";
import { Account } from "./_page/account";
import { foodIn } from "./_page/say";
import { OrderPage } from "./orders/[order]/_page/order-page";

const push = vi.hoisted(() => vi.fn());
vi.mock("next/navigation", async (original) => ({ ...(await original<typeof import("next/navigation")>()), useRouter: () => ({ push }), usePathname: () => "/en/account" }));
vi.mock("@/actions/account-order-actions", () => ({ cancelOrder: vi.fn(), orderStatus: vi.fn(), reorderItems: vi.fn() }));
vi.mock("@/actions/address-actions", () => ({ deleteAddressAction: vi.fn(), saveAddressAction: vi.fn(), setDefaultAddressAction: vi.fn() }));
vi.mock("@/actions/auth-actions", () => ({ changePasswordAction: vi.fn(), signOutAction: vi.fn() }));
vi.mock("@/actions/favourite-actions", () => ({ setFavourite: vi.fn() }));
vi.mock("@/actions/profile-actions", () => ({ updateNameAction: vi.fn() }));

const OK = { success: true, message: "" };
const product = (slug: string) => ({ ...BUILT_IN_SHELF.products.find((one) => one.slug === slug)!, id: `id-${slug}` });
const ORDER: PastOrder = { id: "o1", number: "ORG-1", status: "Shipped", at: "2026-12-26T22:30:00Z", total: 190, front: product("mangoes"), food: ["Mangoes", "Bread", "Tea"].map((en) => ({ id: en, name: { en, ar: en }, quantity: 2 })) };
const HOME = { id: "a1", fullName: "Mona Ali", phone: "01012345678", line1: "9 Road 9", line2: "flat 4", city: "Maadi", governorate: "Cairo", area: "maadi", isDefault: true } as Address;
const WORK = { ...HOME, id: "a2", line1: "3 Tahrir street", line2: null, area: "dokki", isDefault: false } as Address;

const show = (part: Partial<React.ComponentProps<typeof Account>> = {}, lang: Lang = "en") =>
  render(inShop(lang, <Account name="Mona Ali" email="mona@example.test" orders={[ORDER]} page={1} pages={1} liked={[]} addresses={[HOME, WORK]} {...part} />));
const press = (name: string | RegExp) => fireEvent.click(screen.getByRole("button", { name }));
/** The name has its own, after the ones of the addresses. */
const saves = () => screen.getAllByRole("button", { name: "Save it" });
const save = (at: number) => fireEvent.click(saves()[at]);
const write = (label: string | RegExp, value: string) => fireEvent.change(screen.getByLabelText(label), { target: { value } });

beforeEach(() => {
  vi.stubGlobal("IntersectionObserver", class { observe() {} disconnect() {} });
  vi.stubGlobal("matchMedia", () => ({ matches: true }));
  push.mockReset();
  for (const action of [cancelOrder, reorderItems, deleteAddressAction, saveAddressAction, setDefaultAddressAction, changePasswordAction, setFavourite, updateNameAction]) vi.mocked(action).mockReset().mockResolvedValue(OK);
  vi.mocked(signOutAction).mockReset().mockResolvedValue();
});
afterEach(() => { cleanup(); vi.unstubAllGlobals(); });

describe("the orders", () => {
  it("say hello, where each order is, what was in it and what it cost", () => {
    show();
    expect(screen.getByRole("heading", { level: 1 }).textContent!.replace(/\s+/g, " ").trim()).toBe("Hello, Mona");
    const order = screen.getByRole("link", { name: "On its way" });
    expect(order).toHaveAttribute("href", "/en/account/orders/o1");
    // Half past midnight in Cairo is the next day
    expect(order.closest("li")!.textContent).toMatch(/27 December/);
    expect(order.closest("li")!.textContent).toMatch(/Mangoes.*Bread/);
    expect(order.closest("li")!.textContent).toContain("190");
  });

  it("put the same food in the basket again", async () => {
    show();
    press("The same again");
    await waitFor(() => expect(push).toHaveBeenCalledWith("/en/basket"));
    expect(reorderItems).toHaveBeenCalledWith("o1");
  });

  it("stay here when nothing of it is for sale", async () => {
    vi.mocked(reorderItems).mockResolvedValue({ success: false, message: "", status: 409 });
    show();
    press("The same again");
    expect((await screen.findByRole("alert")).textContent).toContain("Nothing of this order is for sale any more");
    expect(push).not.toHaveBeenCalled();
  });

  it("show the way to the food before the first order", () => {
    show({ orders: [] });
    expect(screen.getByText("Nothing ordered yet")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Look at the food" })).toHaveAttribute("href", "/en/products");
  });

  it("have a way to older and newer orders", () => {
    show({ page: 2, pages: 3 });
    expect(screen.getByRole("link", { name: "Older orders" }).getAttribute("href")).toContain("page=3");
    expect(screen.getByRole("link", { name: "Newer orders" }).getAttribute("href")).toContain("page=1");
  });
});

it("names two foods, and counts the rest", () => {
  const number = String;
  expect(foodIn(["Tea"], "en", number)).toBe("Tea");
  expect(foodIn(["Tea", "Bread"], "en", number)).toBe("Tea and Bread");
  expect(foodIn(["Tea", "Bread", "Eggs", "Figs"], "en", number)).toBe("Tea, Bread and 2 more");
  expect(foodIn(["شاي", "عيش", "بيض"], "ar", number)).toBe("شاي، عيش و1 كمان");
});

describe("what you like", () => {
  it("can be taken out", async () => {
    show({ liked: [product("strawberries")] });
    press("Take it out of this list: Strawberries");
    await waitFor(() => expect(setFavourite).toHaveBeenCalledWith("id-strawberries", false));
  });

  it("is not there when it is empty", () => {
    show();
    expect(screen.queryByText("What you like")).toBeNull();
  });
});

describe("your doors", () => {
  const door = (street: string) => within(screen.getByText(street).closest("li")!);

  it("say which one is first, and change that", async () => {
    show();
    expect(door("9 Road 9, flat 4").getByText("We come here first")).toBeInTheDocument();
    fireEvent.click(door("3 Tahrir street").getByRole("button", { name: "Come here first" }));
    await waitFor(() => expect(setDefaultAddressAction).toHaveBeenCalledWith("a2"));
  });

  it("change one, with the answers of before", async () => {
    show();
    fireEvent.click(door("9 Road 9, flat 4").getByRole("button", { name: "Change" }));
    expect(screen.getByLabelText("Street, building and flat")).toHaveValue("9 Road 9, flat 4");
    expect(screen.getByLabelText("Area")).toHaveValue("maadi");
    write("Street, building and flat", "10 Road 9");
    save(0);
    await waitFor(() => expect(saveAddressAction).toHaveBeenCalled());
    const sent = vi.mocked(saveAddressAction).mock.calls[0][0];
    expect([sent.get("id"), sent.get("street")]).toEqual(["a1", "10 Road 9"]);
    await waitFor(() => expect(screen.queryByLabelText("Street, building and flat")).toBeNull());
  });

  it("take a new one, and check it first", async () => {
    show({ addresses: [] });
    press("Another address");
    save(0);
    expect(screen.getByText("Write a phone number of 11 digits")).toBeInTheDocument();
    expect(saveAddressAction).not.toHaveBeenCalled();
  });

  it("stop at ten", () => {
    show({ addresses: Array.from({ length: 10 }, (_, at) => ({ ...WORK, id: `a${at}` })) });
    expect(screen.queryByRole("button", { name: "Another address" })).toBeNull();
  });
});

describe("you", () => {
  it("changes the name", async () => {
    show();
    write("Your name", " Mona Adel ");
    press("Save it");
    await waitFor(() => expect(updateNameAction).toHaveBeenCalledWith("Mona Adel"));
    expect(await screen.findByText("Saved")).toBeInTheDocument();
  });

  it("changes the password, and says when the old one is wrong", async () => {
    vi.mocked(changePasswordAction).mockResolvedValueOnce({ success: false, message: "", status: 400 });
    show();
    press("Change my password");
    write("The password now", "Old-pass1");
    write("The new password", "short");
    save(1);
    expect(changePasswordAction).not.toHaveBeenCalled();
    write("The new password", "New-pass1");
    save(1);
    expect(await screen.findByText("That is not your password")).toBeInTheDocument();
    await waitFor(() => expect(saves()).toHaveLength(2));
    save(1);
    expect(await screen.findByText("Your new password works")).toBeInTheDocument();
  });

  it("signs out to the home page of the same language", async () => {
    show({}, "ar");
    press("اخرج");
    await waitFor(() => expect(signOutAction).toHaveBeenCalledWith("/ar"));
  });
});

describe("one order", () => {
  const one = (status: string) => render(inShop("en", <OrderPage id="o1" status={status} title={{ en: "We got it", ar: "وصلنا" }} at={ORDER.at} note="Ring twice" order={{ number: "ORG-1", area: "maadi", street: "9 Road 9", subtotal: 165, delivery: 25, lines: [] }} food={[{ slug: "mangoes", name: { en: "Mangoes", ar: "مانجو" } }]} />));

  it("asks one time more before it cancels", async () => {
    one("Pending");
    press("Cancel this order");
    expect(cancelOrder).not.toHaveBeenCalled();
    press("Yes, cancel it");
    await waitFor(() => expect(cancelOrder).toHaveBeenCalledWith("o1"));
  });

  it("says when it is too late", async () => {
    vi.mocked(cancelOrder).mockResolvedValue({ success: false, message: "", status: 409 });
    one("Pending");
    press("Cancel this order");
    press("Yes, cancel it");
    expect((await screen.findByRole("alert")).textContent).toContain("It is too late to cancel");
  });

  it.each(["Confirmed", "Shipped", "Delivered", "NotDelivered", "Cancelled"])("cannot be cancelled when it is %s", (status) => {
    one(status);
    expect(screen.queryByRole("button", { name: "Cancel this order" })).toBeNull();
  });

  it("says it when nobody opened the door, and can be ordered again", () => {
    one("NotDelivered");
    expect(screen.getByText(/nobody opened/)).toBeInTheDocument();
    expect(screen.queryByText("How was it?")).toBeNull();
    expect(screen.getByRole("button", { name: /again/i })).toBeInTheDocument();
  });

  it("asks how the food was only when it arrived", () => {
    one("Delivered");
    expect(screen.getByRole("link", { name: "Mangoes" })).toHaveAttribute("href", "/en/products/mangoes#say");
    cleanup();
    one("Shipped");
    expect(screen.queryByText("How was it?")).toBeNull();
  });
});
