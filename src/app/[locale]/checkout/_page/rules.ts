import { toLatinDigits, type Text } from "@/lib/shop/lang";
import { SAY } from "./say";

/** What a new address needs. The API checks it again. */
export const RULES: Record<string, { ok: (answer: string) => boolean; say: Text }> = {
  fullName: { ok: (answer) => answer.length > 1, say: SAY.needName },
  phone: { ok: (answer) => /^01\d{9}$/.test(toLatinDigits(answer).replace(/\s/g, "")), say: SAY.needPhone },
  street: { ok: (answer) => answer.length > 3, say: SAY.needStreet },
};

/** The questions of the form that need work, in the order of the page. A question that is not in the form is not asked. */
export const wrongIn = (answers: FormData): string[] =>
  Object.keys(RULES).filter((name) => answers.has(name) && !RULES[name].ok(String(answers.get(name)).trim()));
