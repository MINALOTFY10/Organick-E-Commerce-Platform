// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { getFromShelf, getShelf } from "./shelf";

const fetchMock = vi.fn();

const mango = {
  id: "p1", slug: "mangoes", name: "Mangoes", nameAr: "مانجو", summary: "Sweet", summaryAr: "مسكرة", startingPrice: 75, compareAtPrice: 90, isInStock: true,
  categoryId: "c1", size: "1 kg", sizeAr: "١ كجم", makerSlug: "farid", imageUrl: "https://example.test/m.jpg",
};
const added = { ...mango, id: "p2", slug: "guava", name: "Guava", nameAr: null, size: null, compareAtPrice: null, makerSlug: "somebody-new" };
const categories = [{ id: "c1", slug: "fruit", name: "Fruit", nameAr: "فاكهة" }];

const answer = (products: object[] | null) => fetchMock.mockImplementation(async (url: string) =>
  products ? Response.json(new URL(url).pathname.toLowerCase().endsWith("/products") ? { items: products } : categories) : new Response(null, { status: 503 }));

beforeEach(() => {
  vi.stubGlobal("fetch", fetchMock);
  vi.stubEnv("API_BASE_URL", "https://api.example.test");
});
afterEach(() => {
  fetchMock.mockReset();
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

describe("the shelf", () => {
  it("comes from the API, with both languages, the size, the offer and the maker", async () => {
    answer([mango]);
    const { products, categories: groups } = await getShelf();
    expect(groups).toEqual([{ slug: "fruit", name: { en: "Fruit", ar: "فاكهة" } }]);
    expect(products).toEqual([{
      id: "p1", slug: "mangoes", name: { en: "Mangoes", ar: "مانجو" }, about: { en: "Sweet", ar: "مسكرة" }, price: 75, was: 90, soldOut: false,
      category: "fruit", size: { en: "1 kg", ar: "١ كجم" }, maker: "farid", image: "https://example.test/m.jpg",
    }]);
  });

  it("puts a product that the shop added at the end, and works without its size, offer and maker", async () => {
    answer([added, mango]);
    const { products } = await getShelf();
    expect(products.map(({ slug }) => slug)).toEqual(["mangoes", "guava"]);
    expect(products[1]).toMatchObject({ name: { en: "Guava", ar: "Guava" }, size: undefined, was: undefined, maker: undefined });
  });

  it("is the built-in one when the API does not answer", async () => {
    answer(null);
    expect((await getShelf()).products).toHaveLength(36);
  });
});

describe("one product", () => {
  it("is found on the shelf", async () => {
    answer([mango]);
    expect((await getFromShelf("mangoes"))?.product.price).toBe(75);
  });

  it("does not exist when the API says so", async () => {
    answer([mango]);
    await expect(getFromShelf("kushari")).resolves.toBeNull();
  });

  it("is an error, and not 'does not exist', when nobody can say it", async () => {
    answer(null);
    await expect(getFromShelf("guava")).rejects.toThrow();
  });
});
