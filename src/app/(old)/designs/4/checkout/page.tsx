"use client";

import Link from "next/link";
import { AreaSelect, Field, PaymentChoice } from "../../_shared/controls";
import { useShop } from "../../_shared/shop-provider";
import { useCheckout } from "../../_shared/use-checkout";
import { Sums } from "../_ui/sums";
import { BASE } from "../_ui/tones";
import s from "../_ui/poster.module.css";

export default function Checkout() {
  const { copy, area, t, number, price } = useShop();
  const { bind, payment, setPayment, submit, order, canOrder } = useCheckout();

  if (order) {
    return (
      <div className={s.message} data-tone="green" role="status">
        <h1>{copy.placed}</h1>
        <p>{copy.placedNote(t(area.name), number(area.minutes))}</p>
        <p>{copy.orderNumber}: <b dir="ltr">{order.number}</b>{copy.comma}{price(order.total)}</p>
        <Link href={BASE} className={s.primary}>{copy.keepShopping}</Link>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className={s.checkout}>
      <h1>{copy.checkoutTitle}</h1>
      <fieldset data-tone="sky">
        <legend>{copy.where}</legend>
        <AreaSelect className={s.field} label={copy.area} />
        <Field label={copy.street} {...bind("street")} className={s.field} autoComplete="street-address" />
        <Field label={copy.flat} {...bind("flat")} className={s.field} />
        <Field label={copy.note} {...bind("note")} className={s.field} />
      </fieldset>
      <fieldset data-tone="hibiscus">
        <legend>{copy.who}</legend>
        <Field label={copy.name} {...bind("name")} className={s.field} autoComplete="name" />
        <Field label={copy.phone} {...bind("phone")} className={s.field} type="tel" hint={copy.phoneHint} autoComplete="tel" />
      </fieldset>
      <fieldset data-tone="green">
        <legend>{copy.how}</legend>
        <PaymentChoice value={payment} onChange={setPayment} className={s.payment} />
      </fieldset>
      <section className={s.totalPanel} data-tone="mango">
        <Sums />
        <button type="submit" className={s.primary} disabled={!canOrder}>{copy.placeOrder}</button>
      </section>
    </form>
  );
}
