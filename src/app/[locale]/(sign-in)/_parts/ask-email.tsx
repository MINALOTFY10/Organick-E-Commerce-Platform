"use client";

import { Button } from "@/components/form/button";
import { TextField } from "@/components/form/fields";
import { Message } from "@/components/form/message";
import { Trouble } from "@/components/form/trouble";
import { useChecked } from "@/components/form/use-checked";
import { useSend } from "@/components/form/use-send";
import type { Text } from "@/lib/shop/lang";
import { useLang } from "@/lib/shop/use-lang";
import type { ActionResult } from "@/types/action-result";
import { EMAIL } from "./rules";
import { REFUSED, SAY } from "./say";

/** Sends a link to an email. The answer is the same for an email that we do not know. */
export function AskEmail({ email, button, sendTo }: { email?: string; button: Text; sendTo: (email: string) => Promise<ActionResult> }) {
  const { t } = useLang();
  const { send, busy, result } = useSend((answers) => sendTo(String(answers.get("email")).trim()));
  const { wrong, form } = useChecked(EMAIL, send);
  return (
    <form {...form}>
      <TextField name="email" type="email" label={t(SAY.email)} error={wrong.email} defaultValue={email} autoComplete="email" maxLength={254} required />
      <Trouble result={result} refused={REFUSED.form} />
      {result?.success && <Message kind="good" title={t(SAY.sent)}>{t(SAY.sentText)}</Message>}
      <Button type="submit" kind={result?.success ? "second" : "main"} busy={busy}>{t(button)}</Button>
    </form>
  );
}
