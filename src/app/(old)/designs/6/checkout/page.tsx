"use client";

import Link from "next/link";
import { AreaSelect, Field, PaymentChoice } from "../../_shared/controls";
import { useShop } from "../../_shared/shop-provider";
import { useCheckout } from "../../_shared/use-checkout";
import { BASE } from "../_ui/shell";
import { Sums } from "../_ui/sums";
import s from "../_ui/street.module.css";

const TRIP = [
  { en: "Order received", ar: "استلمنا الطلب" },
  { en: "Packing your bags", ar: "بنجهز الأكياس" },
  { en: "Driver on the road", ar: "المندوب في الطريق" },
  { en: "At your door", ar: "عند باب البيت" },
];

export default function Checkout() {
  const { copy, area, t, number, price } = useShop();
  const { bind, payment, setPayment, submit, order, canOrder } = useCheckout();

  if (order) {
    return (
      <div className={s.message} role="status">
        <h1>{copy.placed}</h1>
        <p>{copy.placedNote(t(area.name), number(area.minutes))}</p>
        <p>{copy.orderNumber}: <b dir="ltr">{order.number}</b>{copy.comma}{price(order.total)}</p>
        <ol className={s.trip}>
          {TRIP.map((item, index) => <li key={item.en} aria-current={index === 0 ? "step" : undefined}>{t(item)}</li>)}
        </ol>
        <Link href={BASE} className={s.primary}>{copy.keepShopping}</Link>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate>
      <h1 className={s.pageTitle}>{copy.checkoutTitle}</h1>
      <fieldset className={s.fields}>
        <legend>{copy.where}</legend>
        <AreaSelect className={s.field} label={copy.area} />
        <Field label={copy.street} {...bind("street")} className={s.field} autoComplete="street-address" />
        <Field label={copy.flat} {...bind("flat")} className={s.field} />
        <Field label={copy.note} {...bind("note")} className={s.field} />
      </fieldset>
      <fieldset className={s.fields}>
        <legend>{copy.who}</legend>
        <Field label={copy.name} {...bind("name")} className={s.field} autoComplete="name" />
        <Field label={copy.phone} {...bind("phone")} className={s.field} type="tel" hint={copy.phoneHint} autoComplete="tel" />
      </fieldset>
      <fieldset className={s.fields}>
        <legend>{copy.how}</legend>
        <PaymentChoice value={payment} onChange={setPayment} className={s.payment} />
      </fieldset>
      <Sums />
      <button type="submit" className={s.primary} disabled={!canOrder}>{copy.placeOrder}</button>
    </form>
  );
}
