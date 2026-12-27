"use client";

import { forgotPasswordAction } from "@/actions/auth-actions";
import { useLang } from "@/lib/shop/use-lang";
import { AskEmail } from "../_parts/ask-email";
import { Door } from "../_parts/door";
import s from "../_parts/door.module.css";
import { SAY, TITLE } from "../_parts/say";
import { Ways } from "../_parts/ways";

export function ForgotPassword() {
  const { t } = useLang();
  return (
    <Door title={TITLE.password} food="olive-oil">
      <p className={s.lead}>{t(SAY.forgotText)}</p>
      <AskEmail button={SAY.sendLink} sendTo={forgotPasswordAction} />
      <Ways ways={[{ href: "/login", say: SAY.signIn }]} />
    </Door>
  );
}
