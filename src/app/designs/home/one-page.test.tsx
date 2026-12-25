import { render } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ShopProvider } from "../_shared/shop-provider";
import { BREAD_DESIGNS } from "./_bread/designs";
import { KITCHEN_DESIGNS } from "./_kitchen/designs";
import { MAKERS_DESIGNS } from "./_makers/designs";
import { ORANGES_DESIGNS } from "./_oranges/designs";
import { laidEdges } from "./_paper/laid";
import { OrderProvider } from "./_parts/order-provider";
import { Home } from "./home";

vi.mock("next/navigation", () => ({ useRouter: () => ({ refresh: vi.fn() }) }));

/** The heights of an edge in hundredths of the screen's width, from left to right. The last two points are the foot of the sheet. */
const heights = (edge: string) => edge.split(", ").slice(0, -2).map((point) => Number(/\+ (-?[\d.]+)vw/.exec(point)![1]));

describe("a sheet that is laid over the section before it", () => {
  it.each([3, 17, 29, 41, 67])("has a tear that stays inside its room (seed %i)", (seed) => {
    for (const lean of [1, -1] as const) {
      const { "--laid-sheet": sheet, "--laid-ink": ink } = laidEdges(seed, lean);
      expect(heights(sheet).length).toBeGreaterThan(50);
      // The room (--lap) is 4 and the tear runs around its middle. Outside it the tear is cut off, or shows a hole
      for (const height of heights(sheet)) expect(Math.abs(height)).toBeLessThanOrEqual(2.1);
      // The ink ends lower, so that a white rim shows
      const rims = heights(ink).map((height, at) => height - heights(sheet)[at]);
      expect(rims.reduce((sum, rim) => sum + rim, 0) / rims.length).toBeGreaterThan(0.5);
    }
  });

  it("leans to the other side, so that two tears in a row are not the same", () => {
    const [first, last] = [heights(laidEdges(29, 1)["--laid-sheet"]).slice(0, 20), heights(laidEdges(29, -1)["--laid-sheet"]).slice(0, 20)];
    const middle = (all: number[]) => all.reduce((sum, one) => sum + one, 0) / all.length;
    expect(middle(first)).toBeGreaterThan(middle(last));
  });
});

describe("the whole page", () => {
  beforeEach(() => {
    vi.stubGlobal("matchMedia", () => ({ matches: true }));
    vi.stubGlobal("IntersectionObserver", class { observe() {} disconnect() {} });
    return () => vi.unstubAllGlobals();
  });

  const designs = MAKERS_DESIGNS.map((makers, at) => ({ makers, oranges: ORANGES_DESIGNS[at], kitchen: KITCHEN_DESIGNS[at], bread: BREAD_DESIGNS[at] }));
  it.each(designs)("tears every section over the one before it ($makers, $oranges, $kitchen, $bread)", (chosen) => {
    const { container } = render(<ShopProvider initialLang="en"><OrderProvider><Home fontClass="" {...chosen} /></OrderProvider></ShopProvider>);
    for (const id of ["makers", "oranges", "bread", "map"]) expect(container.querySelector(`#${id}`)!.closest("[data-laid]"), id).not.toBeNull();
    // Each one is torn in its own way
    const edges = [...container.querySelectorAll<HTMLElement>("[data-laid]")].map((sheet) => sheet.style.getPropertyValue("--laid-sheet"));
    expect(new Set(edges).size).toBe(4);
  });
});
