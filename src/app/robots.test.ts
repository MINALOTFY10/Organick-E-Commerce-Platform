import { describe, expect, it } from "vitest";
import robots from "./robots";

const [rule] = [robots().rules].flat();
/** A rule covers every address that starts with it. */
const mayVisit = (path: string) => ![rule.disallow ?? []].flat().some((start) => path.startsWith(start));

describe("robots.txt", () => {
  it.each(["/", "/en", "/ar", "/en?makers=Street", "/products", "/products/oranges", "/en/makers", "/ar/makers/hoda", "/en/blog/one", "/ar/contact", "/sitemap.xml"])("lets search engines read %s", (path) => {
    expect(mayVisit(path)).toBe(true);
  });

  // Our addresses have no slash at the end, so a rule for "/admin/" does not cover "/admin"
  it.each(["/admin", "/admin/orders", "/account", "/account/orders", "/checkout", "/en/checkout", "/ar/checkout", "/en/thanks/o-1", "/ar/thanks/o-1", "/en/account", "/ar/account/orders/o-1", "/en/unauthorized", "/ar/unauthorized", "/api/categories"])("keeps them out of %s", (path) => {
    expect(mayVisit(path)).toBe(false);
  });
});
