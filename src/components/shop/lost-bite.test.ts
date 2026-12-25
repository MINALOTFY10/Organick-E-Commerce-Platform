import { describe, expect, it } from "vitest";
import { bitten } from "./lost-bite";

const BITE = { x: 30, y: 30, width: 20, height: 10 };
const points = (edge: string) => edge.split(", ").map((point) => point.split(" ").map(parseFloat));

describe("a bite", () => {
  it("is the same every time, so the server and the browser draw the same one", () => {
    expect(bitten(BITE, 3)).toEqual(bitten(BITE, 3));
    expect(bitten(BITE, 3)).not.toEqual(bitten(BITE, 4));
  });

  it("starts with the whole sheet, and the hole stays around its middle", () => {
    const [sheet, hole] = [points(bitten(BITE, 3).sheet).slice(0, 5), points(bitten(BITE, 3).sheet).slice(5, 60)];
    expect(sheet).toEqual([[0, 0], [100, 0], [100, 100], [0, 100], [0, 0]]);
    expect(hole.every(([x, y]) => Math.abs(x - 30) < 14 && Math.abs(y - 30) < 7)).toBe(true);
  });
});
