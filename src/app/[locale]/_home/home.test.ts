import { describe, expect, it } from "vitest";
import { totalsOf } from "@/components/shop/order";
import { ripped, tornArch, tornBand } from "@/components/paper/holes";
import { scrap, tornDown } from "@/components/paper/torn";
import { BUILT_IN } from "@/lib/shop/shop-data";
import { WRAPS } from "./wrap/wraps";

const line = (price: number, quantity: number, available = true) => ({ price, quantity, available });
const totals = (...lines: ReturnType<typeof line>[]) => totalsOf(lines, 25, 60);

describe("the order", () => {
  it("costs nothing while it is empty", () => {
    expect(totals()).toEqual({ count: 0, subtotal: 0, delivery: 0, total: 0, missing: 0 });
  });

  it("adds delivery and says what is missing to the minimum of 60", () => {
    expect(totals(line(20, 2))).toEqual({ count: 2, subtotal: 40, delivery: 25, total: 65, missing: 20 });
  });

  it("is missing nothing at exactly the minimum", () => {
    expect(totals(line(60, 1)).missing).toBe(0);
  });

  it("does not count money for what the shop does not have any more", () => {
    expect(totals(line(70, 1), line(90, 1, false))).toEqual({ count: 2, subtotal: 70, delivery: 25, total: 95, missing: 0 });
    expect(totals(line(90, 1, false))).toMatchObject({ subtotal: 0, delivery: 0, total: 0 });
  });
});

describe("the wraps", () => {
  it("have a different id each, since each id has one photo outline", () => {
    expect(new Set(WRAPS.map((wrap) => wrap.id)).size).toBe(WRAPS.length);
  });

  it("reach the minimum order with one wrap", () => {
    for (const wrap of WRAPS) expect(totals(line(BUILT_IN.goods[wrap.slug].price, 1)).missing).toBe(0);
  });
});

describe("the torn edge", () => {
  it("is the same on the server and in the browser", () => {
    expect(tornDown(50, 36, 7)).toBe(tornDown(50, 36, 7));
  });

  it("runs from the top to the bottom", () => {
    const points = tornDown(50, 36, 7).split(", ");
    expect(points[0]).toMatch(/ 0\.00%$/);
    expect(points.at(-1)).toMatch(/ 100\.00%$/);
  });
});

describe("a ripped hole", () => {
  const points = (polygon: string) => polygon.split(", ").map((point) => point.split(" ").map(parseFloat));
  // The first five points are the sheet itself, and the last one closes it.
  const hole = (polygon: string) => points(polygon).slice(5, -1);
  const { sheet, ink } = ripped({ x: 50, y: 50, width: 40, height: 40 }, 23);

  it("stays inside the sheet", () => {
    for (const value of hole(ink).flat()) {
      expect(value).toBeGreaterThan(0);
      expect(value).toBeLessThan(100);
    }
  });

  it("has a white rim all around: the ink ends further from the middle than the paper", () => {
    const reach = ([x, y]: number[]) => Math.hypot(x - 50, y - 50);
    hole(sheet).forEach((point, at) => expect(reach(hole(ink)[at])).toBeGreaterThan(reach(point)));
  });
});

describe("the holes for the bread", () => {
  /** How far down from --top each point of the hole is. The first five points are the sheet, and the last two close the hole. */
  const depths = (polygon: string) => polygon.split(", ").slice(5, -2).map((point) => Number(/\+ (-?[\d.]+)vw/.exec(point)?.[1]));

  it("are the same on the server and in the browser", () => {
    const arch = { x: 30, y: 4, width: 30, height: 40 };
    expect(tornArch(arch, 23)).toEqual(tornArch(arch, 23));
    expect(tornBand(28, 64, 12)).toEqual(tornBand(28, 64, 12));
  });

  it("have a white rim along the whole band, above it and below it", () => {
    const { sheet, ink } = tornBand(28, 64, 12), colour = depths(ink);
    depths(sheet).forEach((white, at, all) => {
      if (at < all.length / 2) expect(colour[at]).toBeLessThan(white);
      else expect(colour[at]).toBeGreaterThan(white);
    });
  });

  it("have a white rim around the foot and the top of the oven", () => {
    const { sheet, ink } = tornArch({ x: 30, y: 4, width: 30, height: 40 }, 23);
    expect(Math.min(...depths(ink))).toBeLessThan(Math.min(...depths(sheet)));
    expect(Math.max(...depths(ink))).toBeGreaterThan(Math.max(...depths(sheet)));
  });
});

describe("a small piece of paper", () => {
  it("looks different for every sign, but always the same for one sign", () => {
    expect(scrap(31)).toBe(scrap(31));
    expect(scrap(31)).not.toBe(scrap(48));
  });
});
