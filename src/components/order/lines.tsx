import type { Text } from "@/lib/shop/lang";
import { useLang } from "@/lib/shop/use-lang";
import s from "./sum.module.css";

export interface OrderLine { id: string; name: Text; quantity: number; price: number }

/** What is in the order, one short line for each food. */
export function Lines({ lines }: { lines: OrderLine[] }) {
  const { t, price, number } = useLang();
  return <ul className={s.lines}>{lines.map((line) => <li key={line.id}><b>{number(line.quantity)}</b><span>{t(line.name)}</span><b>{price(line.price)}</b></li>)}</ul>;
}
