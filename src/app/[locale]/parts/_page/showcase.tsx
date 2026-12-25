"use client";

import { Search } from "lucide-react";
import { Button, ButtonLink } from "@/components/form/button";
import { PasswordField, TextField } from "@/components/form/fields";
import { type Look, LookContext } from "@/components/form/look";
import { Message } from "@/components/form/message";
import { Ink } from "@/components/paper/ink";
import { Laid } from "@/components/paper/laid";
import { Link } from "@/i18n/navigation";
import type { Text } from "@/lib/shop/lang";
import { useLang } from "@/lib/shop/use-lang";
import { AddressForm } from "./address-form";
import s from "./showcase.module.css";
import { SAY } from "./words";

const LOOKS: { id: string; name: Text }[] = [
  { id: "torn", name: { en: "Torn paper", ar: "ورق مقطوع" } },
  { id: "slip", name: { en: "Order slip", ar: "بون الطلب" } },
  { id: "sticker", name: { en: "Stickers", ar: "ستيكر" } },
];

const Ground = ({ ink, children }: { ink: "pink" | "blue" | "white"; children: React.ReactNode }) => (
  <section className={s.ground} data-ground={ink}>
    {ink !== "white" && <Ink className={s.ink} />}
    <div className={s.inside}>{children}</div>
  </section>
);

/** The same parts in one of the three looks, so that the owner can choose. This page goes when the choice is made. */
export function Showcase({ id, look }: { id: string; look: Look }) {
  const { t } = useLang();
  return (
    <LookContext value={look}>
      <Ground ink="pink">
        <nav className={s.looks} aria-label={t(SAY.looks)}>
          {LOOKS.map((one) => <Link key={one.id} href={`/parts/${one.id}`} scroll={false} aria-current={one.id === id ? "page" : undefined}>{t(one.name)}</Link>)}
        </nav>
        <h1>{t(SAY.where)}</h1>
        <AddressForm />
      </Ground>
      <Laid seed={17} lean={-1}>
        <Ground ink="blue">
          <h2>{t(SAY.welcome)}</h2>
          <form className={s.form} onSubmit={(event) => event.preventDefault()}>
            <TextField name="email" label={t(SAY.email)} type="email" autoComplete="email" placeholder="mona@example.com" required />
            <PasswordField name="password" label={t(SAY.password)} autoComplete="current-password" required />
            <div className={`${s.wide} ${s.row}`}>
              <Button type="submit">{t(SAY.signIn)}</Button>
              <Button kind="second">{t(SAY.register)}</Button>
              <ButtonLink href="/" kind="quiet">{t(SAY.forgot)}</ButtonLink>
            </div>
          </form>
        </Ground>
      </Laid>
      <Laid seed={41} lean={1}>
        <Ground ink="white">
          <h2>{t(SAY.states)}</h2>
          <div className={s.row}>
            <Button>{t(SAY.order)}</Button>
            <Button kind="second">{t(SAY.saveIt)}</Button>
            <Button kind="quiet">{t(SAY.back)}</Button>
            <Button kind="danger">{t(SAY.remove)}</Button>
            <Button busy>{t(SAY.order)}</Button>
            <Button disabled>{t(SAY.soldOut)}</Button>
          </div>
          <div className={s.form}>
            <TextField name="find" label={t(SAY.find)} type="search" icon={<Search size={22} aria-hidden />} required />
            <TextField name="phone-wrong" label={t(SAY.phone)} type="tel" defaultValue="0101234" hint={t(SAY.phoneHint)} error={t(SAY.needPhone)} required />
          </div>
          <div className={s.messages}>
            <Message kind="good" title={t(SAY.saved)} />
            <Message kind="bad" title={t(SAY.refused)}>{t(SAY.refusedText)}</Message>
            <Message kind="info" title={t(SAY.info)} />
          </div>
        </Ground>
      </Laid>
    </LookContext>
  );
}
