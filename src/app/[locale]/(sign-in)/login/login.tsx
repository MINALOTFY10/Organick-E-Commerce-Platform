"use client";

import { useRouter } from "next/navigation";
import { type AuthResult, signInAction } from "@/actions/auth-actions";
import { Button } from "@/components/form/button";
import { PasswordField, TextField } from "@/components/form/fields";
import { Trouble } from "@/components/form/trouble";
import { useChecked } from "@/components/form/use-checked";
import { useSend } from "@/components/form/use-send";
import { useOrder } from "@/components/shop/use-order";
import { useLang } from "@/lib/shop/use-lang";
import { Door } from "../_parts/door";
import { LOGIN } from "../_parts/rules";
import { REFUSED, SAY, TITLE } from "../_parts/say";
import { Ways, withBack } from "../_parts/ways";

/** `back` is the page that asked for the sign-in. */
export function Login({ back }: { back?: string }) {
  const { t, lang } = useLang();
  const { refresh } = useOrder();
  // The way back has a language already, or it is a page without one. So this is the plain router
  const router = useRouter();
  const { send, busy, result } = useSend<AuthResult>(async (answers) => {
    const answer = await signInAction(String(answers.get("email")).trim(), String(answers.get("password")), back, `/${lang}`);
    // The email is not confirmed yet: the next page helps with that
    if (!answer.success && answer.redirectTo) router.push(`/${lang}${answer.redirectTo}`);
    return answer;
  }, {
    leaves: true,
    then: ({ redirectTo }: AuthResult) => {
      // What was in the basket before is now with the customer
      refresh();
      router.replace(redirectTo ?? `/${lang}`);
    },
  });
  const { wrong, form } = useChecked(LOGIN, send);
  return (
    <Door title={TITLE.login} food="eggs-breakfast">
      <form {...form}>
        <TextField name="email" type="email" label={t(SAY.email)} error={wrong.email} autoComplete="email" maxLength={254} required />
        <PasswordField name="password" label={t(SAY.password)} error={wrong.password} autoComplete="current-password" maxLength={128} required />
        <Trouble result={result} refused={REFUSED.login} />
        <Button type="submit" busy={busy}>{t(SAY.signIn)}</Button>
      </form>
      <Ways ways={[{ href: withBack("/register", back), say: SAY.isNew }, { href: "/forgot-password", say: SAY.forgot }]} />
    </Door>
  );
}
