"use client";

import { useId } from "react";
import { Faces } from "./faces";
import { describedBy, Notes } from "./fields";
import f from "./form.module.css";
import { useLook } from "./look";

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
  onChange?: (value: string) => void;
}

function Choice({ name, value, label, note, onChoose, ...rest }: Option & { name: string; required?: boolean; defaultChecked?: boolean; onChoose: () => void }) {
  const id = useId();
  const { s, edges } = useLook(name + value);
  return (
    <label className={`${f.choice} ${s.choice}`} style={edges}>
      <Faces s={s} />
      <input {...rest} type="radio" name={name} value={value} onChange={onChoose} className={`${f.dot} ${s.dot}`} aria-labelledby={`${id}-name`} aria-describedby={note && `${id}-note`} />
      <span className={s.words}><b id={`${id}-name`}>{label}</b>{note && <small id={`${id}-note`}>{note}</small>}</span>
    </label>
  );
}

/** One question with a few answers. All answers can be seen, so use it for two to five. */
export function Choices({ name, label, options, hint, error, required, defaultValue, onChange }: ChoicesProps) {
  const id = useId();
  const { s } = useLook(name);
  return (
    <fieldset className={`${f.field} ${s.field}`} data-wrong={error ? true : undefined} aria-describedby={describedBy(id, { hint, error })}>
      <legend className={s.name}>{label}</legend>
      <div className={`${f.choices} ${s.choices}`}>
        {options.map((option) => <Choice key={option.value} {...option} name={name} required={required} defaultChecked={defaultValue === undefined ? undefined : option.value === defaultValue} onChoose={() => onChange?.(option.value)} />)}
      </div>
      <Notes id={id} hint={hint} error={error} />
    </fieldset>
  );
}
