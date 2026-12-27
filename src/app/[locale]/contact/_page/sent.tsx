import { useEffect, useRef } from "react";
import { Button, ButtonLink } from "@/components/form/button";
import { Message } from "@/components/form/message";
import { useLang } from "@/lib/shop/use-lang";
import s from "./contact.module.css";
import { SAY } from "./say";

/** The slip after it was sent, with the words of the visitor on it. */
export function Sent({ message, again }: { message: string; again: () => void }) {
  const { t } = useLang();
  const news = useRef<HTMLDivElement>(null);
  // The button that had the focus went away with the form
  useEffect(() => news.current?.focus(), []);
  return (
    <div className={s.sent}>
      <div ref={news} tabIndex={-1}><Message kind="good" title={t(SAY.sent)}>{t(SAY.sentText)}</Message></div>
      <blockquote dir="auto">{message}</blockquote>
      <div className={s.ways}>
        <Button kind="second" onClick={again}>{t(SAY.another)}</Button>
        <ButtonLink href="/products" kind="quiet">{t(SAY.food)}</ButtonLink>
      </div>
    </div>
  );
}
