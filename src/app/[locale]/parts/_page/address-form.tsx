"use client";

import { useEffect, useRef, useState } from "react";
import { Button, ButtonLink } from "@/components/form/button";
import { Choices } from "@/components/form/choices";
import { LongField, SelectField, TextField, Tick } from "@/components/form/fields";
import { Message } from "@/components/form/message";
import { AREAS } from "@/components/map/cairo";
import { toLatinDigits, type Text } from "@/lib/shop/lang";
import { useLang } from "@/lib/shop/use-lang";
import s from "./showcase.module.css";
import { SAY } from "./words";

const RULES: Record<string, { ok: (answer: string) => boolean; say: Text }> = {
  name: { ok: (answer) => answer.length > 1, say: SAY.needName },
  phone: { ok: (answer) => /^01\d{9}$/.test(toLatinDigits(answer).replace(/\s/g, "")), say: SAY.needPhone },
  area: { ok: Boolean, say: SAY.needArea },
  street: { ok: (answer) => answer.length > 3, say: SAY.needStreet },
  pay: { ok: Boolean, say: SAY.needPay },
};

/** An example. The real form comes with the checkout, and the API checks the answers. */
export function AddressForm() {
  const { t } = useLang();
  const form = useRef<HTMLFormElement>(null);
  const [wrong, setWrong] = useState<Record<string, string>>({});
  const [step, setStep] = useState<"new" | "wrong" | "busy" | "done">("new");
  const done = useRef<HTMLDivElement>(null);

  // The good news stands at the top of the form, and the visitor is at its foot
  useEffect(() => { if (step === "done") done.current?.scrollIntoView({ block: "center" }); }, [step]);

  // A mark goes away as soon as the answer is right. A new mark only comes when the visitor sends the form
  const mend = (event: React.ChangeEvent<HTMLFormElement>) => {
    const { name, value } = event.target as unknown as HTMLInputElement;
    if (wrong[name] && RULES[name].ok(value.trim())) setWrong(Object.fromEntries(Object.entries(wrong).filter(([other]) => other !== name)));
  };

  const send = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const answers = new FormData(event.currentTarget);
    const found = Object.entries(RULES).filter(([name, { ok }]) => !ok(String(answers.get(name) ?? "").trim()));
    setWrong(Object.fromEntries(found.map(([name, { say }]) => [name, t(say)])));
    if (found.length > 0) {
      setStep("wrong");
      // The keyboard goes to the first answer that needs work
      form.current?.querySelector<HTMLElement>(`[name="${found[0][0]}"]`)?.focus();
      return;
    }
    setStep("busy");
    setTimeout(() => setStep("done"), 1500);
  };

  return (
    <form ref={form} onSubmit={send} onChange={mend} noValidate className={s.form}>
      {step === "wrong" && <div className={s.wide}><Message kind="bad" title={t(SAY.check)}>{t(SAY.checkText)}</Message></div>}
      {step === "done" && <div ref={done} className={s.wide}><Message kind="good" title={t(SAY.ordered)}>{t(SAY.orderedText)}</Message></div>}
      <TextField name="name" label={t(SAY.name)} error={wrong.name} autoComplete="name" required />
      <TextField name="phone" label={t(SAY.phone)} type="tel" hint={t(SAY.phoneHint)} error={wrong.phone} autoComplete="tel" required />
      <SelectField name="area" label={t(SAY.area)} empty={t(SAY.areaEmpty)} options={AREAS.map(({ id, name }) => ({ value: id, label: t(name) }))} error={wrong.area} required />
      <TextField name="street" label={t(SAY.street)} error={wrong.street} autoComplete="street-address" required />
      <div className={s.wide}><LongField name="note" label={t(SAY.note)} hint={t(SAY.noteHint)} /></div>
      <div className={s.wide}>
        <Choices
          name="pay" label={t(SAY.pay)} error={wrong.pay} required
          options={[{ value: "cash", label: t(SAY.cash), note: t(SAY.cashNote) }, { value: "card", label: t(SAY.card), note: t(SAY.cardNote) }]}
        />
      </div>
      <div className={s.wide}><Tick name="save" label={t(SAY.save)} /></div>
      <div className={`${s.wide} ${s.row}`}>
        <Button type="submit" busy={step === "busy"}>{t(SAY.order)}</Button>
        <ButtonLink href="/" kind="quiet">{t(SAY.back)}</ButtonLink>
      </div>
    </form>
  );
}
