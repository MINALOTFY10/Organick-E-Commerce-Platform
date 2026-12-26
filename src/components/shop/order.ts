/** The money side of an order. No React here, so it is easy to test. */

import type { Line } from "./basket";

export interface Totals { count: number; subtotal: number; delivery: number; total: number; missing: number }

export function totalsOf(lines: Pick<Line, "quantity" | "price" | "available">[], fee: number, minimum: number): Totals {
  const count = lines.reduce((sum, line) => sum + line.quantity, 0);
  // What the shop does not have any more is not paid, like in the API
  const payable = lines.filter(({ available }) => available);
  const subtotal = payable.reduce((sum, line) => sum + line.price * line.quantity, 0);
  const delivery = payable.length === 0 ? 0 : fee;
  return { count, subtotal, delivery, total: subtotal + delivery, missing: count === 0 ? 0 : Math.max(minimum - subtotal, 0) };
}
