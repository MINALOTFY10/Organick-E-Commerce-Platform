import { beforeEach, describe, expect, it, vi } from "vitest";
import { ApiError, apiSend } from "@/lib/api/client";
import { changeCartQuantity, getCartCount, mergeGuestCart, setCartQuantity } from "./cart";
import { parseGuestCart, withQuantity } from "./guest-cart";

const jar = new Map<string, string>();

vi.mock("next/headers", () => ({
  cookies: async () => ({
    get: (name: string) => (jar.has(name) ? { value: jar.get(name) } : undefined),
    set: (cookie: { name: string; value: string }) => jar.set(cookie.name, cookie.value),
    delete: (name: string) => jar.delete(name),
  }),
}));

vi.mock("@/lib/api/client", async (original) => ({
  ...(await original<typeof import("@/lib/api/client")>()),
  apiSend: vi.fn(),
}));

const send = vi.mocked(apiSend);
const APPLE = "11111111-1111-1111-1111-111111111111";
const BREAD = "22222222-2222-2222-2222-222222222222";

function apiCart(items: { variantId: string; quantity: number; isAvailable?: boolean }[]) {
  return {
    items: items.map((item) => ({
      productName: "Product",
      slug: "product",
      imageUrl: "",
      unitPrice: 10,
      isAvailable: true,
      ...item,
    })),
    itemCount: items.reduce((total, item) => total + item.quantity, 0),
    subtotal: 0,
    shippingFee: 0,
    total: 0,
  };
}

beforeEach(() => {
  jar.clear();
  send.mockReset();
});

describe("guest cart cookie", () => {
  it("drops anything that is not an id with a quantity", () => {
    expect(parseGuestCart(`${APPLE}:2,nonsense,${BREAD}:0,${BREAD}:100,<script>:1`)).toEqual([
      { variantId: APPLE, quantity: 2 },
    ]);
  });

  it("limits the quantity and removes a line at 0", () => {
    const lines = withQuantity([], APPLE, 500);
    expect(lines).toEqual([{ variantId: APPLE, quantity: 99 }]);
    expect(withQuantity(lines, APPLE, 0)).toEqual([]);
  });
});

describe("a visitor's cart", () => {
  it("adds to the cookie once the API confirms the stock", async () => {
    jar.set("og_cart", `${APPLE}:1`);
    send.mockResolvedValue(apiCart([{ variantId: APPLE, quantity: 3 }]));

    await changeCartQuantity(APPLE, 2);

    expect(jar.get("og_cart")).toBe(`${APPLE}:3`);
    expect(await getCartCount()).toBe(3);
  });

  it("refuses more than the stock and keeps the cart as it was", async () => {
    jar.set("og_cart", `${APPLE}:1`);
    send.mockResolvedValue(apiCart([{ variantId: APPLE, quantity: 5, isAvailable: false }]));

    await expect(setCartQuantity(APPLE, 5)).rejects.toBeInstanceOf(ApiError);

    expect(jar.get("og_cart")).toBe(`${APPLE}:1`);
  });
});

describe("a signed-in customer's cart", () => {
  it("adds to what the API already holds", async () => {
    jar.set("og_access", "token");
    send.mockResolvedValue(apiCart([{ variantId: APPLE, quantity: 2 }]));

    await changeCartQuantity(APPLE, 1);

    expect(send).toHaveBeenLastCalledWith("PUT", "/api/v{version}/cart/items/{variantId}", {
      params: { variantId: APPLE },
      body: { quantity: 3 },
      accessToken: "token",
    });
    expect(jar.has("og_cart")).toBe(false);
  });
});

describe("merging at sign-in", () => {
  it("sends the browser cart and then forgets it", async () => {
    jar.set("og_cart", `${APPLE}:2,${BREAD}:1`);

    await mergeGuestCart("token");

    expect(send).toHaveBeenCalledWith("POST", "/api/v{version}/cart/merge", {
      body: { items: [{ variantId: APPLE, quantity: 2 }, { variantId: BREAD, quantity: 1 }] },
      accessToken: "token",
    });
    expect(jar.has("og_cart")).toBe(false);
  });

  it("keeps the browser cart when the merge fails", async () => {
    jar.set("og_cart", `${APPLE}:2`);
    send.mockRejectedValue(new ApiError(503, "down"));

    await expect(mergeGuestCart("token")).rejects.toBeInstanceOf(ApiError);

    expect(jar.get("og_cart")).toBe(`${APPLE}:2`);
  });
});
