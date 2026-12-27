import { describe, expect, it } from "vitest";
import { nextStatuses } from "./order-status";

describe("nextStatuses", () => {
  it.each([
    ["Pending", ["Confirmed", "Cancelled"]],
    ["Confirmed", ["Shipped", "Cancelled"]],
    ["Shipped", ["Delivered", "NotDelivered"]],
    ["Delivered", []],
    ["Cancelled", []],
    ["NotDelivered", []],
  ])("offers the moves the API allows from %s", (status, expected) => {
    expect(nextStatuses(status)).toEqual(expected);
  });
});
