"use client";

import { resetPasswordAction } from "@/actions/auth-actions";
import { Button, ButtonLink } from "@/components/form/button";
import { PasswordField } from "@/components/form/fields";
import { Message } from "@/components/form/message";
import { NEW_PASSWORD, SAY as PASSWORD } from "@/components/form/new-password";
import { Trouble } from "@/components/form/trouble";
import { useChecked } from "@/components/form/use-checked";
import { useSend } from "@/components/form/use-send";
import { useLang } from "@/lib/shop/use-lang";
import { Door } from "../_parts/door";
import { REFUSED, SAY, TITLE } from "../_parts/say";
import { Ways } from "../_parts/ways";

const RULES = { password: NEW_PASSWORD };

/** Behind the link in the mail. Without the whole link there is nothing to do here but get a new one. */
export function ResetPassword({ email, token }: { email?: string; token?: string }) {
  const { t } = useLang();
  const { send, busy, result } = useSend((answers) => resetPasswordAction(email ?? "", token ?? "", String(answers.get("password"))));
  const { wrong, form } = useChecked(RULES, send);
  if (!email || !token) {
    return (
      <Door title={TITLE.password} food="olive-oil">
        <Message kind="bad" title={t(REFUSED.link.title)}>{t(REFUSED.link.text)}</Message>
        <ButtonLink href="/forgot-password">{t(SAY.newLink)}</ButtonLink>
      </Door>
    );
  }
  return (
    <Door title={TITLE.password} food="olive-oil">
      {result?.success ? (
        <><Message kind="good" title={t(SAY.saved)}>{t(SAY.savedText)}</Message><ButtonLink href="/login">{t(SAY.signIn)}</ButtonLink></>
      ) : (
        <form {...form}>
          {/* A password manager reads whose password this is */}
          <input type="email" name="username" value={email} autoComplete="username" readOnly hidden />
          <PasswordField name="password" label={t(SAY.newPassword)} hint={wrong.password ? undefined : t(PASSWORD.rule)} error={wrong.password} autoComplete="new-password" maxLength={128} required />
          <Trouble result={result} refused={REFUSED.link} />
          <Button type="submit" busy={busy}>{t(SAY.save)}</Button>
          {result && <Ways ways={[{ href: "/forgot-password", say: SAY.newLink }]} />}
        </form>
      )}
    </Door>
  );
}
