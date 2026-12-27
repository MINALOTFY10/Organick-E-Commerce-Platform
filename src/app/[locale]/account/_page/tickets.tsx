import { OrderAgain } from "@/components/order/order-again";
import { statusOf } from "@/components/order/status";
import { Ink } from "@/components/paper/ink";
import { Link } from "@/i18n/navigation";
import { useLang } from "@/lib/shop/use-lang";
import { None } from "./none";
import type { OrdersProps } from "./table";
import s from "./tickets.module.css";

/** Like the kitchen of a bakery: every order is a paper ticket, and all of them hang from one rail. */
export function Tickets({ title, orders, pager }: OrdersProps) {
  const { t, price, number, date } = useLang();
  return (
    <section className={s.kitchen}>
      <Ink className={s.blue} eager />
      <h1>{title}</h1>
      {orders.length === 0 ? <div data-ground="blue"><None /></div> : (
        <>
          <div className={s.rail} aria-hidden />
          <ul className={s.tickets}>
            {orders.map(({ id, number: name, status, at, total, food }) => (
              <li key={id} data-ground="pink">
                <div className={s.lift}><div className={s.paper}><Ink className={s.pink} sizes="(min-width: 60rem) 25vw, 80vw" /></div></div>
                <h2><Link href={`/account/orders/${id}`}>{t(statusOf(status))}</Link></h2>
                <p>{date(at)}<small dir="ltr">{name}</small></p>
                <ul>{food.map((one) => <li key={one.id}><b>{number(one.quantity)}</b> {t(one.name)}</li>)}</ul>
                <strong>{price(total)}</strong>
                <OrderAgain id={id} kind="quiet" />
              </li>
            ))}
          </ul>
        </>
      )}
      <div data-ground="blue">{pager}</div>
    </section>
  );
}
