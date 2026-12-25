"use client";

import Link from "next/link";
import { AreaSelect, Field, PaymentChoice } from "../../_shared/controls";
import { useShop } from "../../_shared/shop-provider";
import { useCheckout } from "../../_shared/use-checkout";
import { BASE } from "../_ui/moments";
import { Sums } from "../_ui/sums";
import s from "../_ui/day.module.css";

export default function Checkout() {
  const { copy, area, t, number, price } = useShop();
  const { bind, payment, setPayment, submit, order, canOrder } = useCheckout();

  if (order) {
    return (
      <div className={s.placed} data-part="morning" role="status">
        <div className={s.risen} aria-hidden />
        <h1>{copy.placed}</h1>
        <p>{copy.placedNote(t(area.name), number(area.minutes))}</p>
        <p>{copy.orderNumber}: <b dir="ltr">{order.number}</b>{copy.comma}{price(order.total)}</p>
        <Link href={BASE} className={s.primary}>{copy.keepShopping}</Link>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate>
      <h1 className={s.pageTitle}>{copy.checkoutTitle}</h1>
      <fieldset className={s.step} data-part="morning">
        <legend>{copy.where}</legend>
        <div>
          <AreaSelect className={s.field} label={copy.area} />
          <Field label={copy.street} {...bind("street")} className={s.field} autoComplete="street-address" />
          <Field label={copy.flat} {...bind("flat")} className={s.field} />
          <Field label={copy.note} {...bind("note")} className={s.field} />
        </div>
      </fieldset>
      <fieldset className={s.step} data-part="noon">
        <legend>{copy.who}</legend>
        <div>
          <Field label={copy.name} {...bind("name")} className={s.field} autoComplete="name" />
          <Field label={copy.phone} {...bind("phone")} className={s.field} type="tel" hint={copy.phoneHint} autoComplete="tel" />
        </div>
      </fieldset>
      <fieldset className={s.step} data-part="evening">
        <legend>{copy.how}</legend>
        <PaymentChoice value={payment} onChange={setPayment} className={s.payment} />
      </fieldset>
      <section className={s.dayEnd}>
        <Sums />
        <button type="submit" className={s.primary} disabled={!canOrder}>{copy.placeOrder}</button>
      </section>
    </form>
  );
}
