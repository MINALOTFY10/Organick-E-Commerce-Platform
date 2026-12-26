"use client";

import { useTranslations } from "next-intl";
import type { ComponentProps } from "react";
import { Link } from "@/i18n/navigation";
import { cut } from "./cut";
import { Faces } from "./faces";
import s from "./form.module.css";

/** main: the one thing to do here. second: another way. quiet: a small way out. danger: cannot be undone. */
type Kind = "main" | "second" | "quiet" | "danger";

type ButtonProps = Omit<ComponentProps<"button">, "className"> & { kind?: Kind; busy?: boolean };

/** While it is busy it keeps the focus and does nothing, so nobody orders twice. */
export function Button({ kind = "main", busy = false, type = "button", onClick, children, ...rest }: ButtonProps) {
  const copy = useTranslations("form");
  return (
    <button
      {...rest} type={type} className={s.button} style={cut(String(children))} data-kind={kind} data-busy={busy || undefined}
      aria-disabled={busy || undefined} onClick={busy ? (event) => event.preventDefault() : onClick}
    >
      <Faces />
      <span className={s.label}>{children}</span>
      {busy && <span className={s.busy}>{copy("busy")}</span>}
    </button>
  );
}

/** Looks like a button, but goes to a page. */
export function ButtonLink({ kind = "main", href, children }: { kind?: Kind; href: string; children: React.ReactNode }) {
  return <Link href={href} className={s.button} style={cut(String(children))} data-kind={kind}><Faces /><span className={s.label}>{children}</span></Link>;
}
