import { OrderAgain } from "@/components/order/order-again";
import { statusOf } from "@/components/order/status";
import { isPale } from "@/components/shop/food-picture";
import { FoodStage, useFront } from "@/components/shop/food-stage";
import { SlipPage } from "@/components/shop/slip-page";
import { Link } from "@/i18n/navigation";
import type { PastOrder } from "@/lib/account/past-orders";
import { BUILT_IN_SHELF } from "@/lib/shop/shelf";
import { useLang } from "@/lib/shop/use-lang";
import { None } from "./none";
import { foodIn } from "./say";
import s from "./table.module.css";

export interface OrdersProps { title: string; orders: PastOrder[]; pager: React.ReactNode }

/** On the table when there is no order with a photo. */
const BREAD = BUILT_IN_SHELF.products.find(({ slug }) => slug === "whole-wheat-bread")!;

/** Like the basket: the food of an order fills the screen, and all orders are on one slip. The order that you touch brings its food to the front. */
export function Table({ title, orders, pager }: OrdersProps) {
  const { t, lang, price, number, date } = useLang();
  const fronts = orders.flatMap(({ front }) => front ?? []);
  const products = fronts.length > 0 ? fronts.filter((one, at) => fronts.findIndex(({ slug }) => slug === one.slug) === at) : [BREAD];
  const { choose, point, ...stage } = useFront(products);
  return (
    <SlipPage title={title} pale={isPale(stage.front)} photos={<FoodStage {...stage} products={products} frame={{ phone: [100, 88], wide: [100, 60] }} eager />}>
      {orders.length === 0 && <None />}
      <ul className={s.orders}>
        {orders.map(({ id, status, at, total, food, front }) => (
          <li key={id} onPointerEnter={() => { if (front) { point(front.slug); choose(front.slug); } }} onFocus={() => front && choose(front.slug)}>
            <h2><Link href={`/account/orders/${id}`}>{t(statusOf(status))}</Link></h2>
            <b>{price(total)}</b>
            <p>{foodIn(food.map(({ name }) => t(name)), lang, number)}<small>{date(at)}</small></p>
            <OrderAgain id={id} kind="quiet" />
          </li>
        ))}
      </ul>
      {pager}
    </SlipPage>
  );
}
