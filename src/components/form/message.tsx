"use client";

import { CircleAlert, CircleCheck, Info } from "lucide-react";
import { Faces } from "./faces";
import f from "./form.module.css";
import { useLook } from "./look";

const ICON = { good: CircleCheck, bad: CircleAlert, info: Info };

/** Tells what happened. Only a bad message interrupts a screen reader. */
export function Message({ kind, title, children }: { kind: keyof typeof ICON; title: string; children?: React.ReactNode }) {
  const { s, edges } = useLook(title);
  const Icon = ICON[kind];
  return (
    <div role={kind === "bad" ? "alert" : "status"} className={`${f.message} ${s.message}`} style={edges} data-kind={kind}>
      <Faces s={s} />
      <Icon size={26} aria-hidden />
      <div><b>{title}</b>{children && <p>{children}</p>}</div>
    </div>
  );
}
