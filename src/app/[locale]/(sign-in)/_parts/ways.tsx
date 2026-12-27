import { ButtonLink } from "@/components/form/button";
import type { Text } from "@/lib/shop/lang";
import { useLang } from "@/lib/shop/use-lang";
import s from "./door.module.css";

/** The small ways out under a form. */
export function Ways({ ways }: { ways: { href: string; say: Text }[] }) {
  const { t } = useLang();
  return <div className={s.ways}>{ways.map(({ href, say }) => <ButtonLink key={href} href={href} kind="quiet">{t(say)}</ButtonLink>)}</div>;
}

/** Another page of the door, which still knows where the visitor was going. */
export const withBack = (path: string, back?: string) => (back ? `${path}?callbackUrl=${encodeURIComponent(back)}` : path);
