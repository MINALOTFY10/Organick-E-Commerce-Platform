// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { getProducts } from "./catalog";
import { toBlog } from "@/mappers/api-blog-mapper";
import { toProduct, toProductDetail } from "@/mappers/api-product-mapper";

const listItem = {
  id: "p1",
  name: "Rolled Oats",
  slug: "rolled-oats",
  summary: "Oats",
  imageUrl: "https://example.test/oats.jpg",
  imageAltText: "Oats",
  startingPrice: 280,
  compareAtPrice: 320,
  defaultVariantId: "v1",
  isInStock: true,
  createdAt: "2026-12-05T20:26:38+00:00",
  categoryId: "c1",
  categoryName: "Grains",
  nameAr: null,
  summaryAr: null,
  size: null,
  sizeAr: null,
  makerSlug: null,
};

describe("toProduct", () => {
  it("shows the compare-at price as the original and the API price as the sale price", () => {
    expect(toProduct(listItem)).toMatchObject({ price: 32000, salePrice: 28000, stock: 1 });
  });

  it("has no sale price without a compare-at price, and no stock when sold out", () => {
    const product = toProduct({ ...listItem, compareAtPrice: null, isInStock: false });

    expect(product).toMatchObject({ price: 28000, salePrice: null, stock: 0 });
  });

  it("takes price and stock of a detail from the default variant", () => {
    const variant = { sku: "s", attributes: [], compareAtPrice: null, size: null, sizeAr: null };
    const product = toProductDetail({
      ...listItem,
      description: "Long text",
      descriptionAr: null,
      variants: [
        { ...variant, id: "other", price: 1, stockQuantity: 1, isDefault: false },
        { ...variant, id: "v1", price: 12.5, stockQuantity: 7, isDefault: true },
      ],
    });

    expect(product).toMatchObject({ price: 1250, stock: 7, defaultVariantId: "v1" });
  });
});

describe("toBlog", () => {
  it("maps section types and keeps their order", () => {
    const blog = toBlog({
      id: "b1",
      slug: "post",
      title: "Post",
      subtitle: "Sub",
      author: "Mina",
      heroImageUrl: "x",
      publishedAt: "2026-03-05T00:00:00+00:00",
      sections: [
        { type: "Heading", content: "A", items: [] },
        { type: "OrderedList", content: null, items: ["one"] },
      ],
    });

    expect(blog).toMatchObject({ slug: "post", publishDate: "2026-03-05", month: "Mar", day: "05" });
    expect(blog.sections.map((s) => [s.type, s.order])).toEqual([
      ["HEADING", 0],
      ["ORDERED_LIST", 1],
    ]);
  });
});

describe("getProducts", () => {
  const fetchMock = vi.fn();

  beforeEach(() => {
    vi.stubGlobal("fetch", fetchMock);
    fetchMock.mockImplementation(async (url: string) =>
      new Response(
        JSON.stringify(
          url.includes("/Categories")
            ? [{ id: "c1", name: "Grains", slug: "grains", description: null, displayOrder: 1 }]
            : { items: [listItem], page: 1, pageSize: 24, totalCount: 1, totalPages: 1 },
        ),
      ),
    );
  });

  afterEach(() => {
    fetchMock.mockReset();
    vi.unstubAllGlobals();
  });

  it("sends the category id for a category name from the URL", async () => {
    await getProducts({ category: "GRAINS", sortBy: "price_asc" });

    const productsUrl = new URL(fetchMock.mock.calls.at(-1)![0]);
    expect(productsUrl.searchParams.get("categoryId")).toBe("c1");
    expect(productsUrl.searchParams.get("sortBy")).toBe("PriceAsc");
  });

  it("returns nothing for an unknown category instead of the whole catalog", async () => {
    await expect(getProducts({ category: "Nope" })).resolves.toEqual({
      products: [],
      totalPages: 0,
      totalCount: 0,
    });
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });
});
