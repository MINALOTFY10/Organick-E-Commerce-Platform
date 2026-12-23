/** The money side of an order. No React here, so it is easy to test. */

import { DELIVERY_FEE, MINIMUM_ORDER } from "../../_shared/delivery";

export interface Line { price: number; quantity: number }

export interface Totals { count: number; subtotal: number; delivery: number; total: number; missing: number }

export function totalsOf(lines: Line[]): Totals {
  const count = lines.reduce((sum, line) => sum + line.quantity, 0);
  const subtotal = lines.reduce((sum, line) => sum + line.price * line.quantity, 0);
  const delivery = count === 0 ? 0 : DELIVERY_FEE;
  return { count, subtotal, delivery, total: subtotal + delivery, missing: count === 0 ? 0 : Math.max(MINIMUM_ORDER - subtotal, 0) };
}
