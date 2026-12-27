import { toLatinDigits } from "@/lib/shop/lang";

/** The most letters that the API takes, see SubmitContactMessageCommandValidator. */
export const MOST = { fullName: 100, email: 254, phone: 30, message: 2000 };

export type Question = keyof typeof MOST;
export type Letter = Record<Question, string>;

export const QUESTIONS = Object.keys(MOST) as Question[];

/** A form is sent with two signs for each new line, and the visitor counted one. */
const clean = (answer: FormDataEntryValue | null) => (typeof answer === "string" ? answer.replace(/\r\n?/g, "\n").trim() : "");

/** The answers of the form, as the shop gets them. */
export const readLetter = (answers: FormData): Letter => ({
  fullName: clean(answers.get("fullName")),
  email: clean(answers.get("email")),
  phone: toLatinDigits(clean(answers.get("phone"))),
  message: clean(answers.get("message")),
});

export const isTooLong = (question: Question, answer: string) => answer.length > MOST[question];

const isThere: Record<Question, (answer: string) => boolean> = {
  fullName: (answer) => answer !== "",
  email: (answer) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(answer),
  phone: () => true,
  message: (answer) => answer !== "",
};

/** The form asks this before it sends, and the server asks it again. */
export const isRight = (question: Question, answer: string) => isThere[question](answer) && !isTooLong(question, answer);
