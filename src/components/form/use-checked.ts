import { useState } from "react";
import type { Text } from "@/lib/shop/lang";
import { useLang } from "@/lib/shop/use-lang";

/** What an answer needs, and what to say when it is not right. The API checks it again. */
export type Rules = Record<string, { ok: (answer: string) => boolean; say: Text }>;

/** The answers that need work, in the order of the rules. A question that is not in the form is not asked. */
export const wrongIn = (rules: Rules, answers: FormData): string[] =>
  Object.keys(rules).filter((name) => answers.has(name) && !rules[name].ok(String(answers.get(name)).trim()));

/** Checks a form when the visitor sends it. A mark goes away as soon as the answer is right. */
export function useChecked(rules: Rules, send: (answers: FormData) => void) {
  const { t } = useLang();
  const [wrong, setWrong] = useState<string[]>([]);
  return {
    /** What is wrong with each answer. */
    wrong: Object.fromEntries(wrong.map((name) => [name, t(rules[name].say)])) as Record<string, string | undefined>,
    /** Put these on the form. */
    form: {
      noValidate: true,
      onChange: (event: React.ChangeEvent<HTMLFormElement>) => {
        const { name, value } = event.target as unknown as HTMLInputElement;
        if (wrong.includes(name) && rules[name].ok(value.trim())) setWrong(wrong.filter((other) => other !== name));
      },
      onSubmit: (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const form = event.currentTarget, answers = new FormData(form);
        // The browser leaves out a question with choices when nothing is chosen
        for (const name of Object.keys(rules)) if (!answers.has(name) && form.elements.namedItem(name)) answers.set(name, "");
        const found = wrongIn(rules, answers);
        setWrong(found);
        // The keyboard goes to the first answer that needs work
        if (found.length > 0) form.querySelector<HTMLElement>(`[name="${found[0]}"]`)?.focus();
        else send(answers);
      },
    },
  };
}
