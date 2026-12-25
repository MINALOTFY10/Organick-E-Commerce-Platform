"use client";

import { ChevronDown, CircleAlert, Eye, EyeOff } from "lucide-react";
import { useTranslations } from "next-intl";
import { type ComponentProps, useId, useState } from "react";
import { Faces } from "./faces";
import f from "./form.module.css";
import { useLook } from "./look";

interface FieldProps {
  name: string;
  label: string;
  hint?: string;
  /** What is wrong, and what to do. */
  error?: string;
}

/** The ids of the error and the hint, for a screen reader. The error comes first. */
export const describedBy = (id: string, { hint, error }: Pick<FieldProps, "hint" | "error">) =>
  [error && `${id}-error`, hint && `${id}-hint`].filter(Boolean).join(" ") || undefined;

/** The hint and the error under a field. */
export function Notes({ id, hint, error }: { id: string } & Pick<FieldProps, "hint" | "error">) {
  const { s } = useLook(id);
  return (
    <>
      {error && <p id={`${id}-error`} className={`${f.error} ${s.error}`}><CircleAlert size={18} aria-hidden />{error}</p>}
      {hint && <p id={`${id}-hint`} className={s.hint}>{hint}</p>}
    </>
  );
}

type FrameProps = FieldProps & {
  required?: boolean;
  /** A picture before the text. */
  icon?: React.ReactNode;
  /** A button or a picture after the text. */
  side?: React.ReactNode;
  children: (control: { id: string; name: string; required?: boolean; className: string; "aria-invalid"?: true; "aria-describedby"?: string }) => React.ReactNode;
};

/** The label, the box and the notes of every field. */
function Frame({ name, label, hint, error, required, icon, side, children }: FrameProps) {
  const id = useId(), copy = useTranslations("form");
  const { s, edges } = useLook(name);
  return (
    <div className={`${f.field} ${s.field}`} data-wrong={error ? true : undefined}>
      <label htmlFor={id} className={s.name}>{label}{!required && <small> ({copy("optional")})</small>}</label>
      <div className={`${f.box} ${s.box}`} style={edges}>
        <Faces s={s} />
        {icon && <span className={`${f.side} ${s.side}`}>{icon}</span>}
        {children({ id, name, required, className: `${f.input} ${s.input}`, "aria-invalid": error ? true : undefined, "aria-describedby": describedBy(id, { hint, error }) })}
        {side && <span className={`${f.side} ${s.side}`}>{side}</span>}
      </div>
      <Notes id={id} hint={hint} error={error} />
    </div>
  );
}

type Own<Tag extends "input" | "textarea" | "select"> = Omit<ComponentProps<Tag>, "className" | "id" | keyof FieldProps>;

const LATIN = ["tel", "email", "url"];

export const TextField = ({ name, label, hint, error, required, icon, type = "text", ...rest }: FieldProps & Own<"input"> & Pick<FrameProps, "icon">) => (
  <Frame {...{ name, label, hint, error, required, icon }}>
    {/* A phone number and an address with @ read from left to right in Arabic too */}
    {(control) => <input {...rest} {...control} type={type} dir={LATIN.includes(type) ? "ltr" : undefined} />}
  </Frame>
);

export const LongField = ({ name, label, hint, error, required, rows = 3, ...rest }: FieldProps & Own<"textarea">) => (
  <Frame {...{ name, label, hint, error, required }}>{(control) => <textarea {...rest} {...control} rows={rows} />}</Frame>
);

export function PasswordField({ name, label, hint, error, required, ...rest }: FieldProps & Own<"input">) {
  const [shown, setShown] = useState(false);
  const copy = useTranslations("form");
  const Icon = shown ? EyeOff : Eye;
  const toggle = <button type="button" onClick={() => setShown(!shown)} aria-label={copy(shown ? "hidePassword" : "showPassword")}><Icon size={22} aria-hidden /></button>;
  return (
    <Frame {...{ name, label, hint, error, required }} side={toggle}>
      {(control) => <input {...rest} {...control} type={shown ? "text" : "password"} dir="ltr" />}
    </Frame>
  );
}

interface SelectFieldProps extends FieldProps {
  /** The first line, for example "Choose your area". It is not an answer. */
  empty?: string;
  options: { value: string; label: string }[];
}

export const SelectField = ({ name, label, hint, error, required, empty, options, value, defaultValue, ...rest }: SelectFieldProps & Own<"select">) => (
  <Frame {...{ name, label, hint, error, required }} side={<ChevronDown size={22} aria-hidden />}>
    {(control) => (
      <select {...rest} {...control} {...(value === undefined ? { defaultValue: defaultValue ?? (empty ? "" : undefined) } : { value })}>
        {empty && <option value="" disabled={required}>{empty}</option>}
        {options.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
      </select>
    )}
  </Frame>
);

/** One thing to agree with. */
export function Tick({ name, label, hint, error, ...rest }: FieldProps & Own<"input">) {
  const id = useId();
  const { s, edges } = useLook(name);
  return (
    <div className={`${f.field} ${s.field}`} data-wrong={error ? true : undefined}>
      <label className={`${f.tick} ${s.tick}`} style={edges}>
        <input {...rest} type="checkbox" name={name} className={`${f.dot} ${s.dot}`} aria-invalid={error ? true : undefined} aria-describedby={describedBy(id, { hint, error })} />
        <span>{label}</span>
      </label>
      <Notes id={id} hint={hint} error={error} />
    </div>
  );
}
