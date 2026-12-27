"use client";

import { confirmEmailAction, resendConfirmationAction } from "@/actions/auth-actions";
import { Button, ButtonLink } from "@/components/form/button";
import { Message } from "@/components/form/message";
import { Trouble } from "@/components/form/trouble";
import { usePress } from "@/components/form/use-send";
import { useLang } from "@/lib/shop/use-lang";
import { AskEmail } from "../_parts/ask-email";
import { Door } from "../_parts/door";
import s from "../_parts/door.module.css";
import { REFUSED, SAY, TITLE } from "../_parts/say";
import { Ways } from "../_parts/ways";

/** After making an account: the link is in the mail. */
export function Inbox({ email }: { email?: string }) {
  const { t } = useLang();
  return (
    <Door title={TITLE.inbox} food="mangoes">
      <p className={s.lead}>{t(SAY.inboxText)}</p>
      <AskEmail email={email} button={SAY.sendAgain} sendTo={resendConfirmationAction} />
      <Ways ways={[{ href: "/login", say: SAY.signIn }]} />
    </Door>
  );
}

/** Behind the link in the mail. It takes a press, because programs that check mail open every link, and a link works one time. */
export function Confirm({ userId, token }: { userId: string; token: string }) {
  const { t } = useLang();
  const { send, busy, result } = usePress(() => confirmEmailAction(userId, token));
  return (
    <Door title={TITLE.confirm} food="mangoes">
      {result?.success ? (
        <><Message kind="good" title={t(SAY.confirmed)}>{t(SAY.confirmedText)}</Message><ButtonLink href="/login">{t(SAY.signIn)}</ButtonLink></>
      ) : (
        <form action={send}>
          <p className={s.lead}>{t(SAY.confirmText)}</p>
          <Trouble result={result} refused={REFUSED.link} />
          <Button type="submit" busy={busy}>{t(SAY.confirm)}</Button>
          {result && <Ways ways={[{ href: "/verify-email", say: SAY.newLink }]} />}
        </form>
      )}
    </Door>
  );
}
