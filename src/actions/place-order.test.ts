import { beforeEach, describe, expect, it, vi } from "vitest";
import { ApiError } from "@/lib/api/client";
import { authedSend } from "@/lib/session/authed-send";
import { placeOrder } from "./place-order";

vi.mock("@/lib/session/authed-send", () => ({ authedSend: vi.fn() }));
vi.mock("next-intl/server", () => ({ getLocale: async () => "ar" }));
vi.mock("@/lib/api/shop-data", () => ({ getShopData: async () => ({ areas: [{ id: "maadi", name: { en: "Maadi", ar: "المعادي" }, minutes: 35 }] }) }));

const send = vi.mocked(authedSend);
const OLD = { id: "a-old", fullName: "Mona", phone: "01012345678", line1: "9 Road 9", line2: null, city: "Cairo", governorate: "Cairo", postalCode: "11431", isDefault: true, area: null };

function form(fields: Record<string, string>) {
  const data = new FormData();
  for (const [name, value] of Object.entries(fields)) data.set(name, value);
  return data;
}
const NEW = { fullName: " Mona Ali ", phone: "٠١٠ ١٢٣٤ ٥٦٧٨", area: "maadi", street: "9 Road 9, flat 4", note: " " };

/** The API: what each call answers. An error is thrown. */
const api = (answers: Record<string, unknown>) => send.mockImplementation(async (method, path) => {
  const answer = answers[`${method} ${path.replace("/api/v{version}/", "")}`];
  if (answer instanceof Error) throw answer;
  return answer as never;
});
const sent = (method: string) => send.mock.calls.filter(([how]) => how === method).map(([, path, options]) => [path, options?.body]);

beforeEach(() => {
  send.mockReset();
  vi.spyOn(console, "error").mockImplementation(() => {});
});

describe("placing an order", () => {
  it("saves a new address with its area, and orders to it", async () => {
    api({ "POST addresses": { id: "a-1" }, "POST orders": { id: "o-1" } });
    expect(await placeOrder(form(NEW))).toEqual({ order: "o-1" });
    expect(sent("POST")).toEqual([
      ["/api/v{version}/addresses", { fullName: "Mona Ali", phone: "01012345678", line1: "9 Road 9, flat 4", city: "Maadi", governorate: "Greater Cairo", area: "maadi", isDefault: false }],
      ["/api/v{version}/orders", { addressId: "a-1", customerNote: null }],
    ]);
  });

  // The emails about the order are in the language of the page
  it("orders to a saved address with one call, and says the language", async () => {
    api({ "POST orders": { id: "o-1" } });
    expect(await placeOrder(form({ addressId: "a-2", note: " Ring twice " }))).toEqual({ order: "o-1" });
    expect(send).toHaveBeenCalledExactlyOnceWith("POST", "/api/v{version}/orders", { body: { addressId: "a-2", customerNote: "Ring twice" }, headers: { "Accept-Language": "ar" } });
  });

  it("gives an old address its area, and changes nothing else in it", async () => {
    api({ "GET addresses": [OLD], "PUT addresses/{id}": undefined, "POST orders": { id: "o-1" } });
    expect(await placeOrder(form({ addressId: "a-old", area: "maadi" }))).toEqual({ order: "o-1" });
    expect(send).toHaveBeenCalledWith("PUT", "/api/v{version}/addresses/{id}", {
      params: { id: "a-old" },
      body: { fullName: "Mona", phone: "01012345678", line1: "9 Road 9", line2: null, city: "Cairo", governorate: "Cairo", postalCode: "11431", area: "maadi" },
    });
  });

  it("does not order when the address is refused or not there", async () => {
    api({ "POST addresses": new ApiError(400, "We do not deliver to this area.") });
    expect(await placeOrder(form(NEW))).toEqual({ problem: "address" });
    api({ "GET addresses": [OLD] });
    expect(await placeOrder(form({ addressId: "of-someone-else", area: "maadi" }))).toEqual({ problem: "address" });
    expect(await placeOrder(form({ ...NEW, area: "atlantis" }))).toEqual({ problem: "address" });
    expect(sent("POST").filter(([path]) => path === "/api/v{version}/orders")).toEqual([]);
  });

  it.each([400, 404, 409])("says that the basket changed when the shop answers %i, and gives the saved address back", async (status) => {
    api({ "POST addresses": { id: "a-1" }, "POST orders": new ApiError(status, "Not enough stock.") });
    expect(await placeOrder(form(NEW))).toEqual({ problem: "changed", addressId: "a-1" });
  });

  it("knows that nothing was ordered when the shop did not take the address", async () => {
    api({ "POST addresses": new ApiError(0, "no connection") });
    expect(await placeOrder(form(NEW))).toEqual({ problem: "silent" });
  });

  it("knows that nothing was ordered when there were too many tries", async () => {
    api({ "POST orders": new ApiError(429, "Too many requests.") });
    expect(await placeOrder(form({ addressId: "a-2" }))).toEqual({ problem: "silent" });
  });

  it.each([0, 500, 503])("does not know if it was ordered when the answer to the order is %i", async (status) => {
    api({ "POST orders": new ApiError(status, "?") });
    expect(await placeOrder(form({ addressId: "a-2" }))).toEqual({ problem: "unsure" });
  });

  it("asks to sign in again, before and after the address", async () => {
    api({ "POST addresses": new ApiError(401, "Please sign in again.") });
    expect(await placeOrder(form(NEW))).toEqual({ problem: "signIn" });
    api({ "POST addresses": { id: "a-1" }, "POST orders": new ApiError(401, "Please sign in again.") });
    expect(await placeOrder(form(NEW))).toEqual({ problem: "signIn", addressId: "a-1" });
  });
});
