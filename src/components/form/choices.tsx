"use client";

import { useId } from "react";
import { cut } from "./cut";
import { Faces } from "./faces";
import { describedBy, Notes } from "./fields";
import s from "./form.module.css";

/** A label with more letters than this stands on more than one line. */
const LONG = 26;

interface Option { value: string; label: string; note?: string; disabled?: boolean }

interface ChoicesProps {
  name: string;
  /** The question. */
  label: string;
  options: Option[];
  hint?: string;
  error?: string;
  required?: boolean;
  defaultValue?: string;
  /** The chosen answer, when the page decides it. */
  value?: string;
  onChange?: (value: string) => void;
}

function Choice({ name, value, label, note, onChoose, ...rest }: Option & { name: string; required?: boolean; defaultChecked?: boolean; checked?: boolean; onChoose: () => void }) {
  const id = useId();
  return (
    <label className={s.choice} style={cut(name + value)} data-long={label.length > LONG || undefined}>
      <Faces />
      <input {...rest} type="radio" name={name} value={value} onChange={onChoose} className={s.dot} aria-labelledby={`${id}-name`} aria-describedby={note && `${id}-note`} />
      <span className={s.words}><b id={`${id}-name`}><bdi>{label}</bdi></b>{note && <small id={`${id}-note`}>{note}</small>}</span>
    </label>
  );
}

/** One question with a few answers. All answers can be seen, so use it for two to five. */
export function Choices({ name, label, options, hint, error, required, defaultValue, value, onChange }: ChoicesProps) {
  const id = useId();
  return (
    <fieldset className={s.field} data-wrong={error ? true : undefined} aria-describedby={describedBy(id, { hint, error })}>
      <legend className={s.name}>{label}</legend>
      <div className={s.choices}>
        {options.map((option) => <Choice key={option.value} {...option} name={name} required={required} {...(value === undefined ? { defaultChecked: defaultValue === undefined ? undefined : option.value === defaultValue } : { checked: option.value === value })} onChoose={() => onChange?.(option.value)} />)}
      </div>
      <Notes id={id} hint={hint} error={error} />
    </fieldset>
  );
}
