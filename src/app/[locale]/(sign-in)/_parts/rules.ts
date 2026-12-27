import type { Rules } from "@/components/form/use-checked";
import { SAY } from "./say";

const filled = (answer: string) => answer.length > 0;

/** The API asks the same of a new password. */
export const isStrong = (password: string) => password.length >= 8 && [/[A-Z]/, /[a-z]/, /[0-9]/].every((kind) => kind.test(password));

const email = { ok: (answer: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(answer), say: SAY.needEmail };

export const LOGIN: Rules = { email, password: { ok: filled, say: SAY.needPassword } };
export const EMAIL: Rules = { email };
export const NEW_PASSWORD: Rules = { password: { ok: isStrong, say: SAY.passwordHint } };
export const REGISTER: Rules = { fullName: { ok: (answer) => answer.length > 1, say: SAY.needName }, email, ...NEW_PASSWORD };
