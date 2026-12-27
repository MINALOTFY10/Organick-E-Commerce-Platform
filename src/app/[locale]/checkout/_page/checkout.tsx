"use client";

import { useTranslations } from "next-intl";
import OldLink from "next/link";
import { useState } from "react";
import { Button, ButtonLink } from "@/components/form/button";
import { Message } from "@/components/form/message";
import { wideOf } from "@/components/map/wide-names";
import { Lines } from "@/components/order/lines";
import { NoLines } from "@/components/order/no-lines";
import { Sum } from "@/components/order/sum";
import { Ink } from "@/components/paper/ink";
import { SEAM, tornStart, tornTop } from "@/components/paper/torn";
import { useOrder } from "@/components/shop/use-order";
import type { Address } from "@/lib/account/account";
import type { Text } from "@/lib/shop/lang";
import { useLang } from "@/lib/shop/use-lang";
import s from "./checkout.module.css";
import { RULES, wrongIn } from "./rules";
import { PROBLEM, SAY } from "./say";
import { useAddress } from "./use-address";
import { usePlaceOrder } from "./use-place-order";
import { Where } from "./where";

const EDGES = {
  "--sheet": tornTop(SEAM.lean, 19), "--print": tornTop(SEAM.lean, 43, SEAM.rim),
  "--side-sheet": tornStart(19), "--side-print": tornStart(59, 5),
} as React.CSSProperties;

/** The order slip: where it goes on pink paper, and what it costs on a blue sheet over it. */
export function Checkout({ names, addresses }: { names: Record<string, Text>; addresses: Address[] }) {
  const { t, lang } = useLang();
  const copy = useTranslations("shop");
  const { lines } = useOrder();
  const address = useAddress(addresses);
  const { send, busy, problem } = usePlaceOrder();
  const [wrong, setWrong] = useState<string[]>([]);
  if (lines.length === 0) return <NoLines title={copy("checkout")} />;

  const area = t(address.to.name);

  // A mark goes away as soon as the answer is right. A new mark only comes when the visitor sends the form
  const mend = (event: React.ChangeEvent<HTMLFormElement>) => {
    const { name, value } = event.target as unknown as HTMLInputElement;
    if (wrong.includes(name) && RULES[name].ok(value.trim())) setWrong(wrong.filter((other) => other !== name));
  };
  const order = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const answers = new FormData(event.currentTarget), found = wrongIn(answers);
    setWrong(found);
    // The keyboard goes to the first answer that needs work
    if (found.length > 0) event.currentTarget.querySelector<HTMLElement>(`[name="${found[0]}"]`)?.focus();
    else send(answers);
  };

  return (
    <form onSubmit={order} onChange={mend} noValidate className={s.checkout}>
      <div className={s.where} data-ground="pink">
        <Ink className={s.pink} eager />
        <h1 style={{ "--letters": wideOf(address.to.id, area, lang) + (lang === "ar" ? 1.2 : 1.3) } as React.CSSProperties}>{copy("to", { area })}</h1>
        <div className={s.questions}><Where address={address} wrong={Object.fromEntries(wrong.map((name) => [name, t(RULES[name].say)]))} /></div>
      </div>
      <div className={s.pay} data-ground="blue" style={EDGES}>
        <div className={s.shadow} aria-hidden><div className={s.white} /></div>
        <Ink className={s.blue} />
        <Lines lines={lines.filter(({ available }) => available).map(({ slug, name, quantity, price }) => ({ id: slug, name: names[slug] ?? name ?? { en: slug, ar: slug }, quantity, price: price * quantity }))} />
        <Sum area={address.to}>
          {wrong.length > 0 && <Message kind="bad" title={t(SAY.check)}>{t(SAY.checkText)}</Message>}
          {problem && <Message kind="bad" title={t(PROBLEM[problem].title)}>{t(PROBLEM[problem].text)}</Message>}
          <p className={s.cash}>{t(SAY.cash)}</p>
          <Button type="submit" busy={busy}>{t(SAY.order)}</Button>
          {/* The pages of the account have no language in their address yet */}
          {problem === "unsure" && <OldLink className={s.way} href="/account/orders">{t(SAY.myOrders)}</OldLink>}
          {problem === "signIn" && <OldLink className={s.way} href={`/login?callbackUrl=/${lang}/checkout`}>{t(SAY.signIn)}</OldLink>}
        </Sum>
        <div><ButtonLink href="/basket" kind="quiet">{t(SAY.back)}</ButtonLink></div>
      </div>
    </form>
  );
}
