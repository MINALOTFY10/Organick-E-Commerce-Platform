// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { BUILT_IN } from "@/lib/shop/shop-data";
import { getShopData } from "./shop-data";

const fetchMock = vi.fn();

const product = { id: "p1", slug: "oranges", name: "Oranges", nameAr: "برتقال", startingPrice: 27.5, isInStock: true, defaultVariantId: "v1" };
const maker = { id: "m1", slug: "hoda", name: "Hoda and Daughters", nameAr: "هدى وبناتها", place: "Giza", placeAr: "الجيزة", craft: "Bread", craftAr: "عيش" };
const delivery = { fee: 30, minimumOrder: 80, currency: "EGP", opensAt: "09:30:00", closesAt: "22:00:00", areas: [{ slug: "maadi", name: "Maadi", nameAr: "المعادي", minutes: 41 }] };

/** An API that knows these answers. A missing one is "not found". */
const answers = (known: { products?: object[]; makers?: object[]; delivery?: object }) =>
  fetchMock.mockImplementation(async (url: string) => {
    const path = new URL(url).pathname.toLowerCase();
    const answer = path.endsWith("/products") ? known.products && { items: known.products } : path.endsWith("/makers") ? known.makers : known.delivery;
    return answer ? Response.json(answer) : new Response(null, { status: 404 });
  });

beforeEach(() => {
  vi.stubGlobal("fetch", fetchMock);
  vi.stubEnv("API_BASE_URL", "https://api.example.test");
});

afterEach(() => {
  fetchMock.mockReset();
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
  vi.useRealTimers();
});

describe("what the shop knows", () => {
  it("comes from the API: prices, makers, fee, minimum and areas", async () => {
    answers({ products: [product], makers: [maker], delivery });
    const shop = await getShopData();
    expect(shop.goods.oranges).toEqual({ slug: "oranges", name: { en: "Oranges", ar: "برتقال" }, price: 27.5, soldOut: false });
    expect(shop.makers.hoda.name).toEqual({ en: "Hoda and Daughters", ar: "هدى وبناتها" });
    expect(shop).toMatchObject({ fee: 30, minimum: 80, hours: { opens: "09:30", closes: "22:00" } });
    expect(shop.areas).toEqual([{ id: "maadi", name: { en: "Maadi", ar: "المعادي" }, minutes: 41 }]);
  });

  it("says sold out when the shelf is empty, and when the shop does not sell it any more", async () => {
    answers({ products: [{ ...product, isInStock: false }] });
    const { goods } = await getShopData();
    expect(goods.oranges.soldOut).toBe(true);
    expect(goods.tomatoes).toEqual({ ...BUILT_IN.goods.tomatoes, soldOut: true });
  });

  it("uses the English name when nobody wrote the Arabic one yet", async () => {
    answers({ products: [{ ...product, nameAr: null }] });
    expect((await getShopData()).goods.oranges.name).toEqual({ en: "Oranges", ar: "Oranges" });
  });

  it("keeps what is built in for each part that the API does not know", async () => {
    answers({ delivery });
    await expect(getShopData()).resolves.toEqual({ ...BUILT_IN, fee: 30, minimum: 80, hours: { opens: "09:30", closes: "22:00" }, areas: [{ id: "maadi", name: { en: "Maadi", ar: "المعادي" }, minutes: 41 }] });
  });

  it("keeps its own hours while an older API does not tell them", async () => {
    answers({ delivery: { ...delivery, opensAt: undefined, closesAt: undefined } });
    expect(await getShopData()).toMatchObject({ fee: 30, hours: BUILT_IN.hours });
  });

  it("never leaves the map without an area", async () => {
    answers({ delivery: { ...delivery, areas: [] } });
    expect((await getShopData()).areas).toEqual(BUILT_IN.areas);
  });

  it("does not keep the visitor waiting while the API wakes up", async () => {
    vi.useFakeTimers();
    fetchMock.mockReturnValue(new Promise(() => {}));
    const shop = getShopData();
    await vi.advanceTimersByTimeAsync(2_000);
    await expect(shop).resolves.toEqual(BUILT_IN);
  });
});

describe("what is built in", () => {
  it("has the 33 groceries and the three breakfasts, all for sale", () => {
    expect(Object.keys(BUILT_IN.goods)).toHaveLength(36);
    expect(Object.values(BUILT_IN.goods).every(({ soldOut }) => !soldOut)).toBe(true);
  });
});
