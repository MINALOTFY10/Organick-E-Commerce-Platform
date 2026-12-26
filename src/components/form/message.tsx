import { CircleAlert, CircleCheck, Info } from "lucide-react";
import { cut } from "./cut";
import { Faces } from "./faces";
import s from "./form.module.css";

const ICON = { good: CircleCheck, bad: CircleAlert, info: Info };

/** Tells what happened. Only a bad message interrupts a screen reader. */
export function Message({ kind, title, children }: { kind: keyof typeof ICON; title: string; children?: React.ReactNode }) {
  const Icon = ICON[kind];
  return (
    <div role={kind === "bad" ? "alert" : "status"} className={s.message} style={cut(title)} data-kind={kind}>
      <Faces />
      <Icon size={26} aria-hidden />
      <div><b>{title}</b>{children && <p>{children}</p>}</div>
    </div>
  );
}
