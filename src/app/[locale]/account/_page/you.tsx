import { useState, useTransition } from "react";
import { changePasswordAction, signOutAction } from "@/actions/auth-actions";
import { updateNameAction } from "@/actions/profile-actions";
import { Button } from "@/components/form/button";
import { PasswordField, TextField } from "@/components/form/fields";
import { Message } from "@/components/form/message";
import { NEW_PASSWORD, SAY as PASSWORD } from "@/components/form/new-password";
import { Trouble } from "@/components/form/trouble";
import { type Rules, useChecked } from "@/components/form/use-checked";
import { useSend } from "@/components/form/use-send";
import { useOrder } from "@/components/shop/use-order";
import { useLang } from "@/lib/shop/use-lang";
import s from "./account.module.css";
import { REFUSED, SAY } from "./say";

const NAME: Rules = { fullName: { ok: (answer) => answer.length > 1, say: SAY.needName } };
const PASSWORDS: Rules = { current: { ok: (answer) => answer.length > 0, say: PASSWORD.need }, password: NEW_PASSWORD };

function Name({ name }: { name: string }) {
  const { t } = useLang();
  const { send, busy, result } = useSend((answers) => updateNameAction(String(answers.get("fullName")).trim()));
  const { wrong, form } = useChecked(NAME, send);
  return (
    <form {...form}>
      <TextField name="fullName" label={t(SAY.name)} error={wrong.fullName} defaultValue={name} autoComplete="name" maxLength={100} required />
      <Trouble result={result} refused={REFUSED.name} />
      {result?.success && <Message kind="good" title={t(SAY.saved)} />}
      <Button type="submit" kind="second" busy={busy}>{t(SAY.save)}</Button>
    </form>
  );
}

function Password({ email, close }: { email: string; close: () => void }) {
  const { t } = useLang();
  const { send, busy, result } = useSend((answers) => changePasswordAction(String(answers.get("current")), String(answers.get("password"))));
  const { wrong, form } = useChecked(PASSWORDS, send);
  if (result?.success) return <Message kind="good" title={t(SAY.passwordSaved)}>{t(SAY.passwordSavedText)}</Message>;
  return (
    <form {...form}>
      {/* A password manager reads whose password this is */}
      <input type="email" name="username" value={email} autoComplete="username" readOnly hidden />
      <PasswordField name="current" label={t(SAY.oldPassword)} error={wrong.current} autoComplete="current-password" maxLength={128} required />
      <PasswordField name="password" label={t(SAY.newPassword)} hint={wrong.password ? undefined : t(PASSWORD.rule)} error={wrong.password} autoComplete="new-password" maxLength={128} required />
      <Trouble result={result} refused={REFUSED.password} />
      <div className={s.ways}><Button type="submit" busy={busy}>{t(SAY.save)}</Button><Button kind="quiet" onClick={close}>{t(SAY.leave)}</Button></div>
    </form>
  );
}

function SignOut() {
  const { t, lang } = useLang();
  const { refresh } = useOrder();
  const [isLeaving, startLeaving] = useTransition();
  // The basket stays with the customer, so the next visitor of this browser gets an empty one
  const leave = () => startLeaving(() => signOutAction(`/${lang}`).finally(refresh));
  return <Button kind="second" busy={isLeaving} onClick={leave}>{t(SAY.signOut)}</Button>;
}

/** The name, the password and the way out. */
export function You({ name, email }: { name: string; email: string }) {
  const { t } = useLang();
  const [changes, setChanges] = useState(false);
  return (
    <section className={s.part} aria-labelledby="you">
      <h2 id="you">{t(SAY.you)}</h2>
      <p className={s.email}><bdi>{email}</bdi></p>
      <Name name={name} />
      {changes ? <Password email={email} close={() => setChanges(false)} /> : <Button kind="quiet" onClick={() => setChanges(true)}>{t(SAY.password)}</Button>}
      <SignOut />
    </section>
  );
}
