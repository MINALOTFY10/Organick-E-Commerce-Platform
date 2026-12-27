import { useState } from "react";
import { submitContactForm } from "@/actions/contact-actions";
import { Button, ButtonLink } from "@/components/form/button";
import { LongField, TextField } from "@/components/form/fields";
import { Message } from "@/components/form/message";
import { Trouble } from "@/components/form/trouble";
import { type Rules, useChecked } from "@/components/form/use-checked";
import { useSend } from "@/components/form/use-send";
import type { Text } from "@/lib/shop/lang";
import { useLang } from "@/lib/shop/use-lang";
import s from "./contact.module.css";
import { isRight, isTooLong, type Letter, MOST, type Question, QUESTIONS, readLetter } from "@/lib/shop/letter";
import { REFUSED, room, SAY, tooLong, WAIT } from "./say";

const rule = (question: Question, say: Text): Rules => ({ [question]: { ok: (answer) => isRight(question, answer), say } });
/** In the order of the form. Only the length of a phone number can be wrong, and that has its own words. */
const RULES: Rules = { ...rule("fullName", SAY.needName), ...rule("phone", SAY.phone), ...rule("email", SAY.needEmail), ...rule("message", SAY.needMessage) };

/** From here the visitor sees how much room is left. */
const NEARLY_FULL = 300;

interface LetterFormProps {
  /** What we know already. */
  start: Partial<Letter>;
  /** The visitor asked for a new slip, so the keyboard goes to the message. */
  again: boolean;
  sent: (letter: Letter) => void;
}

/** The order slip with a message on it. Nothing is cut off: a text that is too long stays, and the field says so. */
export function LetterForm({ start, again, sent }: LetterFormProps) {
  const { t, number } = useLang();
  const [written, setWritten] = useState<Partial<Letter>>({});
  const { send, busy, result } = useSend(async (answers) => {
    const answer = await submitContactForm(answers);
    if (answer.success) sent(readLetter(answers));
    return answer;
  });
  const { wrong, form } = useChecked(RULES, send);

  const read = (from: HTMLFormElement) => setWritten(readLetter(new FormData(from)));
  const lengthOf = (question: Question) => written[question]?.length ?? 0;
  const errors = Object.fromEntries(QUESTIONS.map((question) => [
    question, isTooLong(question, written[question] ?? "") ? t(tooLong(number(lengthOf(question)), number(MOST[question]))) : wrong[question],
  ])) as Record<Question, string | undefined>;
  const left = MOST.message - lengthOf("message");

  return (
    <form
      {...form} className={s.form}
      onChange={(event: React.ChangeEvent<HTMLFormElement>) => { read(event.currentTarget); form.onChange(event); }}
      onSubmit={(event) => { read(event.currentTarget); form.onSubmit(event); }}
    >
      <p className={s.lead}>{t(SAY.lead)}</p>
      <div className={s.pair}>
        <TextField name="fullName" label={t(SAY.name)} error={errors.fullName} defaultValue={start.fullName} autoComplete="name" required />
        <TextField name="phone" type="tel" label={t(SAY.phone)} error={errors.phone} defaultValue={start.phone} autoComplete="tel" />
      </div>
      <TextField name="email" type="email" label={t(SAY.email)} error={errors.email} defaultValue={start.email} autoComplete="email" required />
      <LongField name="message" label={t(SAY.message)} error={errors.message} hint={left >= 0 && left <= NEARLY_FULL ? t(room(number(left))) : undefined} autoFocus={again} required />
      {result?.status === 429 ? <Message kind="bad" title={t(WAIT.title)}>{t(WAIT.text)}</Message> : <Trouble result={result} refused={REFUSED} />}
      <div className={s.ways}>
        <Button type="submit" busy={busy}>{t(SAY.send)}</Button>
        <ButtonLink href="/account" kind="quiet">{t(SAY.order)}</ButtonLink>
      </div>
    </form>
  );
}
