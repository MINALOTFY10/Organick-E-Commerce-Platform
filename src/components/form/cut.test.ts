import { describe, expect, it } from "vitest";
import { cut } from "./cut";

describe("the hand-cut edges of a piece", () => {
  it("are the same every time, so that the server and the browser draw the same piece", () => {
    expect(cut("phone")).toEqual(cut("phone"));
  });

  it("are different for every piece, also when the names are almost the same", () => {
    const pieces = ["phone", "phones", "street", "pay", "paycash", "paycard"].map((name) => JSON.stringify(cut(name)));
    expect(new Set(pieces).size).toBe(pieces.length);
  });

  it("stay close to the edge, so that they never cut into the words", () => {
    const steps = [...JSON.stringify(cut("اسمك")).matchAll(/([\d.]+)px/g)].map(([, px]) => Number(px));
    expect(steps.length).toBeGreaterThan(20);
    expect(Math.max(...steps)).toBeLessThan(10);
  });
});
