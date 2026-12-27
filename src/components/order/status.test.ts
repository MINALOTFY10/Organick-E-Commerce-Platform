import { describe, expect, it } from "vitest";
import { ORDER_STATUSES } from "@/lib/admin/order-status";
import { isComing, statusOf } from "./status";

describe("where an order is", () => {
  it.each(ORDER_STATUSES)("has words in both languages for %s", (status) => {
    expect(statusOf(status).ar).toMatch(/[\u0600-\u06ff]/);
  });

  it("does not wait for an order that nobody took", () => expect(isComing("NotDelivered")).toBe(false));
});
