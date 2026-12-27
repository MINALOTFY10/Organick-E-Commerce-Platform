import type { Line } from "@/components/shop/basket";
import type { Text } from "@/lib/shop/lang";
import { useLang } from "@/lib/shop/use-lang";

const GONE: Text = { en: "Not enough left", ar: "ما بقاش يكفي" }, NONE: Text = { en: "Sold out", ar: "خلص" };

/** What a line costs, or why it costs nothing. */
export function LinePrice({ line, soldOut }: { line: Line; soldOut: boolean }) {
  const { t, price } = useLang();
  return <b data-gone={!line.available || undefined}>{line.available ? price(line.price * line.quantity) : t(soldOut ? NONE : GONE)}</b>;
}
