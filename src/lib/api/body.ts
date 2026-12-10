import type { components } from "./schema";

/**
 * A request body checked against the API's contract: a wrong or missing field
 * fails the type check instead of failing when an admin clicks Save.
 */
export function body<Name extends keyof components["schemas"]>(_name: Name, value: components["schemas"][Name]) {
  return value;
}
