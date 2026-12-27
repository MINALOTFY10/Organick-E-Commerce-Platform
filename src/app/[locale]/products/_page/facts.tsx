import { useShop } from "@/components/shop/shop-provider";
import { Stepper } from "@/components/shop/stepper";
import { useArrival } from "@/components/shop/use-arrival";
import { useOrder } from "@/components/shop/use-order";
import { Button } from "@/components/form/button";
import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { useLang } from "@/lib/shop/use-lang";
import type { ShelfProduct } from "@/lib/shop/shelf";
import { SAY } from "../_parts/say";
import { Was } from "@/components/shop/tag";
import s from "./facts.module.css";

/** What there is to know about a product, printed like the lines of an order slip. */
export function Facts({ product }: { product: ShelfProduct }) {
  const { t, price } = useLang();
  const copy = useTranslations("shop");
  const { makers } = useShop(), { area } = useOrder(), arrival = useArrival();
  const maker = product.maker && makers[product.maker];
  const lines = [
    [SAY.price, <>{price(product.price)} <Was product={product} /></>],
    product.size && [SAY.size, t(product.size)],
    maker && [SAY.from, <><Link href={`/makers/${product.maker}`}>{t(maker.name)}</Link>{copy("comma")}{t(maker.place)}</>],
    [SAY.brings, `${t(area.name)}${copy("comma")}${arrival(area.minutes)}`],
  ].filter(Boolean) as [typeof SAY.price, React.ReactNode][];
  return <dl className={s.facts}>{lines.map(([name, fact]) => <div key={name.en}><dt>{t(name)}</dt><dd>{fact}</dd></div>)}</dl>;
}

/** The button that puts the first one in the order. After that it makes place for the amount. */
export function TakeIt({ product }: { product: ShelfProduct }) {
  const { t } = useLang();
  const copy = useTranslations("shop");
  const { quantityOf, setQuantity } = useOrder();
  if (quantityOf(product.slug) > 0) return <div className={s.amount}><Stepper product={product} /></div>;
  return <Button disabled={product.soldOut} onClick={() => setQuantity(product.slug, 1)}>{product.soldOut ? copy("soldOut") : t(SAY.take)}</Button>;
}
