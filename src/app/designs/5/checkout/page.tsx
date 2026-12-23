"use client";

import Link from "next/link";
import { useState } from "react";
import type { FieldName } from "../../_shared/checkout-rules";
import { AreaSelect, Field, PaymentChoice } from "../../_shared/controls";
import { useShop } from "../../_shared/shop-provider";
import { useCheckout } from "../../_shared/use-checkout";
import { BASE } from "../_ui/shell";
import { Sums } from "../_ui/sums";
import s from "../_ui/aubergine.module.css";

const WORDS = {
  who: { en: "Who should we ask for?", ar: "نسأل على مين؟" },
  where: { en: "Where are we going?", ar: "رايحين فين؟" },
  how: { en: "How would you like to pay?", ar: "تحب تدفع إزاي؟" },
  next: { en: "Continue", ar: "كمل" },
  change: { en: "Change", ar: "عدّل" },
};

const STEPS: { id: "who" | "where" | "how"; fields: FieldName[] }[] = [
  { id: "who", fields: ["name", "phone"] },
  { id: "where", fields: ["street", "flat", "note"] },
  { id: "how", fields: [] },
];

export default function Checkout() {
  const { copy, area, t, number, price } = useShop();
  const { bind, check, fields, payment, setPayment, submit, order, canOrder } = useCheckout();
  const [step, setStep] = useState(0);

  if (order) {
    return (
      <div className={s.quiet} role="status">
        <h1>{copy.placed}</h1>
        <p>{copy.placedNote(t(area.name), number(area.minutes))}</p>
        <p>{copy.orderNumber}: <b dir="ltr">{order.number}</b>{copy.comma}{price(order.total)}</p>
        <Link href={BASE} className={s.primary}>{copy.keepShopping}</Link>
      </div>
    );
  }

  const answers = [
    [fields.name, fields.phone].join(copy.comma),
    [t(area.name), fields.street, fields.flat].filter(Boolean).join(copy.comma),
  ];

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    if (step === STEPS.length - 1) return submit(event);
    event.preventDefault();
    if (check(event.currentTarget, STEPS[step].fields)) setStep(step + 1);
  };

  return (
    <form onSubmit={onSubmit} noValidate className={s.split}>
      <div className={s.questions}>
        {STEPS.slice(0, step).map(({ id }, index) => (
          <div key={id} className={s.answered}>
            <p>{answers[index]}</p>
            <button type="button" onClick={() => setStep(index)} aria-label={`${t(WORDS.change)}: ${t(WORDS[id])}`}>{t(WORDS.change)}</button>
          </div>
        ))}
        {/* The key restarts the entrance for each question. */}
        <fieldset key={step}>
          <legend>{t(WORDS[STEPS[step].id])}</legend>
          {step === 0 && (
            <>
              <Field label={copy.name} {...bind("name")} className={s.field} autoComplete="name" />
              <Field label={copy.phone} {...bind("phone")} className={s.field} type="tel" hint={copy.phoneHint} autoComplete="tel" />
            </>
          )}
          {step === 1 && (
            <>
              <AreaSelect className={s.field} label={copy.area} />
              <Field label={copy.street} {...bind("street")} className={s.field} autoComplete="street-address" />
              <Field label={copy.flat} {...bind("flat")} className={s.field} />
              <Field label={copy.note} {...bind("note")} className={s.field} />
            </>
          )}
          {step === 2 && <PaymentChoice value={payment} onChange={setPayment} className={s.payment} />}
        </fieldset>
        <button type="submit" className={s.primary} disabled={!canOrder}>
          {step === STEPS.length - 1 ? copy.placeOrder : t(WORDS.next)}
        </button>
      </div>
      <aside><Sums /></aside>
    </form>
  );
}
