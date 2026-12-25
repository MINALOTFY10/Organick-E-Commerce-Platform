import { beforeEach, describe, expect, it, vi } from "vitest";

const KEY = "og_order";
const EMPTY = { area: "dokki", wraps: [], items: {}, banner: { wrap: null, folded: false } };
/** A page that is opened again starts with a new store, but with what this tab remembers. */
const openPage = async () => { vi.resetModules(); return (await import("./order-store")).orderStore; };

beforeEach(() => sessionStorage.clear());

describe("what this tab remembers of the order", () => {
  it("starts empty, with delivery to Dokki", async () => {
    expect((await openPage()).read()).toEqual(EMPTY);
  });

  it("is still there after the page is opened again, so another language keeps the order", async () => {
    const before = await openPage();
    const order = { area: "maadi", wraps: [65], items: { oranges: 2 }, banner: { wrap: "honey", folded: true } };
    before.change(() => order);
    expect((await openPage()).read()).toEqual(order);
  });

  it("tells who listens, until they stop", async () => {
    const store = await openPage(), listener = vi.fn();
    const stop = store.subscribe(listener);
    store.change((order) => ({ ...order, area: "maadi" }));
    stop();
    store.change((order) => ({ ...order, area: "dokki" }));
    expect(listener).toHaveBeenCalledTimes(1);
  });

  it.each(["not json", "null", "7", '{"area":3,"wraps":"x","items":[]}', '{"area":"dokki","wraps":["9"],"items":{"oranges":"2"}}', '{"area":"dokki","wraps":[],"items":{}}', '{"area":"dokki","wraps":[],"items":{},"banner":{"wrap":7}}'])("starts empty when the memory is broken: %s", async (saved) => {
    sessionStorage.setItem(KEY, saved);
    expect((await openPage()).read()).toEqual(EMPTY);
  });

  it("works in a browser that refuses storage", async () => {
    const refuse = vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => { throw new Error("refused"); });
    const store = await openPage();
    store.change((order) => ({ ...order, wraps: [65] }));
    expect(store.read().wraps).toEqual([65]);
    refuse.mockRestore();
  });
});
