/** The products and totals of one order, as they were when it was placed. */

import type { Order } from "@/lib/account/account";
import { formatCents, toCents } from "@/lib/constants/currency";

export default function OrderLines({ order }: { order: Order }) {
  const money = (value: number | string) => formatCents(toCents(value));

  return (
    <>
      <ul className="divide-y divide-gray-100">
        {order.items.map((item) => (
          <li key={item.variantId} className="flex items-center gap-4 py-3">
            <img
              src={item.imageUrl || "/img/product-example.png"}
              alt={item.productName}
              className="w-14 h-14 rounded-xl object-cover border border-gray-100"
            />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-(--primary-color) truncate">{item.productName}</p>
              <p className="text-xs text-(--muted-foreground)">Qty: {Number(item.quantity)}</p>
            </div>
            <p className="text-sm font-semibold text-(--primary-color) shrink-0">{money(item.lineTotal)}</p>
          </li>
        ))}
      </ul>

      <dl className="mt-4 space-y-2 border-t border-gray-200 pt-4 text-sm">
        <div className="flex justify-between text-(--muted-foreground)">
          <dt>Subtotal</dt>
          <dd>{money(order.subtotal)}</dd>
        </div>
        <div className="flex justify-between text-(--muted-foreground)">
          <dt>Shipping</dt>
          <dd>{money(order.shippingFee)}</dd>
        </div>
        <div className="flex justify-between font-bold text-(--primary-color) text-base">
          <dt>Total</dt>
          <dd>{money(order.total)}</dd>
        </div>
      </dl>
    </>
  );
}
