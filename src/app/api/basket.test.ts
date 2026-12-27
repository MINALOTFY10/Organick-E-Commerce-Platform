// @vitest-environment node
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ApiError } from "@/lib/api/client";
import { getCart, setCartQuantity } from "@/lib/cart/cart";
import { EMPTY_CART, type CartLineView } from "@/mappers/api-cart-mapper";
import { GET, PUT } from "./basket/route";

vi.mock("@/lib/cart/cart", () => ({ getCart: vi.fn(), setCartQuantity: vi.fn() }));
vi.mock("@/lib/api/shop-data", () => ({ text: (en: string, ar?: string | null) => ({ en, ar: ar || en }), getShopProducts: async () => [{ slug: "oranges", defaultVariantId: "v-oranges" }] }));

const ORANGES = { variantId: "v-oranges", slug: "oranges", name: "Oranges", nameAr: "برتقال", quantity: 2, unitPrice: 2500, isAvailable: true } as CartLineView;
const HIDDEN = { ...ORANGES, variantId: "v-hidden", slug: "hidden", isAvailable: false };

const change = (body: unknown) => PUT(new Request("https://shop.example.test/api/basket", { method: "PUT", body: typeof body === "string" ? body : JSON.stringify(body) }));
const holds = (...items: CartLineView[]) => vi.mocked(getCart).mockResolvedValue({ ...EMPTY_CART, items });

beforeEach(() => {
  vi.mocked(setCartQuantity).mockReset().mockResolvedValue();
  holds(ORANGES);
});

describe("the address of the basket", () => {
  it("gives the lines with both names, and prices in pounds", async () => {
    const answer = await GET();
    expect(await answer.json()).toEqual({ lines: [{ slug: "oranges", name: { en: "Oranges", ar: "برتقال" }, quantity: 2, price: 25, available: true }] });
  });

  it("changes one line by the name of the product", async () => {
    const answer = await change({ slug: "oranges", quantity: 2 });
    expect(setCartQuantity).toHaveBeenCalledWith("v-oranges", 2);
    expect(answer.status).toBe(200);
  });

  it("says when there is not enough, and still gives the basket", async () => {
    vi.mocked(setCartQuantity).mockRejectedValue(new ApiError(409, "Only 2 left."));
    const answer = await change({ slug: "oranges", quantity: 3 });
    expect(answer.status).toBe(409);
    expect((await answer.json()).lines).toHaveLength(1);
  });

  it("does not add what the shop does not sell", async () => {
    const answer = await change({ slug: "unicorn", quantity: 1 });
    expect(answer.status).toBe(409);
    expect(setCartQuantity).not.toHaveBeenCalled();
  });

  it("can take out what the shop has stopped selling", async () => {
    holds(HIDDEN);
    await change({ slug: "hidden", quantity: 0 });
    expect(setCartQuantity).toHaveBeenCalledWith("v-hidden", 0);
  });

  it.each([{}, "not json", { slug: "oranges" }, { slug: 7, quantity: 1 }, { slug: "oranges", quantity: 1.5 }, { slug: "oranges", quantity: -1 }, { slug: "oranges", quantity: 100 }, { slug: "../admin", quantity: 1 }])("refuses nonsense: %j", async (body) => {
    expect((await change(body)).status).toBe(400);
    expect(setCartQuantity).not.toHaveBeenCalled();
  });

  it("says so when the API does not answer, without telling why", async () => {
    vi.mocked(setCartQuantity).mockRejectedValue(new ApiError(0, "https://secret.internal could not be reached"));
    const log = vi.spyOn(console, "error").mockImplementation(() => {});
    const answer = await change({ slug: "oranges", quantity: 1 });
    expect(answer.status).toBe(503);
    expect(await answer.text()).not.toContain("secret");
    log.mockRestore();
  });
});
