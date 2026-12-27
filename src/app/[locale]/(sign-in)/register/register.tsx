"use client";

import { signUpAction } from "@/actions/auth-actions";
import { Button } from "@/components/form/button";
import { PasswordField, TextField } from "@/components/form/fields";
import { SAY as PASSWORD } from "@/components/form/new-password";
import { Trouble } from "@/components/form/trouble";
import { useChecked } from "@/components/form/use-checked";
import { useSend } from "@/components/form/use-send";
import { useRouter } from "@/i18n/navigation";
import { useLang } from "@/lib/shop/use-lang";
import { Door } from "../_parts/door";
import { REGISTER } from "../_parts/rules";
import { REFUSED, SAY, TITLE } from "../_parts/say";
import { Ways, withBack } from "../_parts/ways";

export function Register({ back }: { back?: string }) {
  const { t } = useLang();
  const router = useRouter();
  const { send, busy, result } = useSend(async (answers) => {
    const email = String(answers.get("email")).trim();
    const answer = await signUpAction(String(answers.get("fullName")).trim(), email, String(answers.get("password")));
    if (answer.success) router.push(`/verify-email?email=${encodeURIComponent(email)}`);
    return answer;
  }, { leaves: true });
  const { wrong, form } = useChecked(REGISTER, send);
  return (
    <Door title={TITLE.register} food="whole-wheat-bread">
      <form {...form}>
        <TextField name="fullName" label={t(SAY.name)} error={wrong.fullName} autoComplete="name" maxLength={100} required />
        <TextField name="email" type="email" label={t(SAY.email)} error={wrong.email} autoComplete="email" maxLength={254} required />
        <PasswordField name="password" label={t(SAY.password)} hint={wrong.password ? undefined : t(PASSWORD.rule)} error={wrong.password} autoComplete="new-password" maxLength={128} required />
        <Trouble result={result} refused={REFUSED.form} />
        <Button type="submit" busy={busy}>{t(SAY.register)}</Button>
      </form>
      <Ways ways={[{ href: withBack("/login", back), say: SAY.isKnown }]} />
    </Door>
  );
}
