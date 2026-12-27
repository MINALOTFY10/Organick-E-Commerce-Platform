import { NEW_PASSWORD, SAY as PASSWORD } from "@/components/form/new-password";
import type { Rules } from "@/components/form/use-checked";
import { SAY } from "./say";

const filled = (answer: string) => answer.length > 0;

const email = { ok: (answer: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(answer), say: SAY.needEmail };

export const LOGIN: Rules = { email, password: { ok: filled, say: PASSWORD.need } };
export const EMAIL: Rules = { email };
export const REGISTER: Rules = { fullName: { ok: (answer) => answer.length > 1, say: SAY.needName }, email, password: NEW_PASSWORD };
