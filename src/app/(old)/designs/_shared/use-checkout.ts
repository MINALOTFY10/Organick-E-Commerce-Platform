"use client";

/** State of the checkout form. Nothing is sent anywhere: this is a preview. */

import { useState } from "react";
import { checkFields, EMPTY_FIELDS, type FieldName } from "./checkout-rules";
import { useShop } from "./shop-provider";

export type Payment = "cash" | "card";

export interface PlacedOrder {
  number: string;
  total: number;
  payment: Payment;
}

export function useCheckout() {
  const { basket, copy, resetBasket } = useShop();
  const [fields, setFields] = useState(EMPTY_FIELDS);
  const [payment, setPayment] = useState<Payment>("cash");
  const [checked, setChecked] = useState<FieldName[]>([]);
  const [order, setOrder] = useState<PlacedOrder | null>(null);
  const errors = checkFields(fields);

  const bind = (name: FieldName) => ({
    name,
    value: fields[name],
    error: checked.includes(name) && errors[name] ? copy[errors[name]] : undefined,
    onChange: (value: string) => setFields((current) => ({ ...current, [name]: value })),
  });

  /** Checks some of the fields. Shows what is wrong and moves to the first problem. */
  const check = (form: HTMLFormElement, names: FieldName[]) => {
    const wrong = names.filter((name) => errors[name]);
    setChecked(names);
    // Focus follows the order on the page, not the order in the list.
    [...form.querySelectorAll("input")].find((input) => wrong.some((name) => name === input.name))?.focus();
    return wrong.length === 0;
  };

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!check(event.currentTarget, Object.keys(fields) as FieldName[])) return;
    setOrder({ number: `ORG-${Date.now().toString().slice(-6)}`, total: basket.total, payment });
    resetBasket();
    window.scrollTo(0, 0);
  };

  return { bind, check, fields, payment, setPayment, submit, order, canOrder: basket.count > 0 && basket.missing === 0 };
}
