"use client";

import { useTranslations } from "next-intl";
import type { ComponentProps } from "react";
import { Link } from "@/i18n/navigation";
import { Faces } from "./faces";
import f from "./form.module.css";
import { useLook } from "./look";

/** main: the one thing to do here. second: another way. quiet: a small way out. danger: cannot be undone. */
type Kind = "main" | "second" | "quiet" | "danger";

type ButtonProps = Omit<ComponentProps<"button">, "className"> & { kind?: Kind; busy?: boolean };

/** While it is busy it keeps the focus and does nothing, so nobody orders twice. */
export function Button({ kind = "main", busy = false, type = "button", onClick, children, ...rest }: ButtonProps) {
  const { s, edges } = useLook(String(children));
  const copy = useTranslations("form");
  return (
    <button
      {...rest} type={type} className={`${f.button} ${s.button}`} style={edges} data-kind={kind} data-busy={busy || undefined}
      aria-disabled={busy || undefined} onClick={busy ? (event) => event.preventDefault() : onClick}
    >
      <Faces s={s} />
      <span className={s.label}>{children}</span>
      {busy && <span className={s.busy}>{copy("busy")}</span>}
    </button>
  );
}

/** Looks like a button, but goes to a page. */
export function ButtonLink({ kind = "main", href, children }: { kind?: Kind; href: string; children: React.ReactNode }) {
  const { s, edges } = useLook(String(children));
  return <Link href={href} className={`${f.button} ${s.button}`} style={edges} data-kind={kind}><Faces s={s} /><span className={s.label}>{children}</span></Link>;
}
