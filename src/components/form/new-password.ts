import type { Text } from "@/lib/shop/lang";
import type { Rules } from "./use-checked";

export const SAY = {
  need: { en: "Write your password", ar: "اكتب الباسورد" },
  rule: { en: "8 letters or more, with a capital letter, a small letter and a number", ar: "٨ حروف إنجليزي أو أكتر، فيهم حرف كبير وحرف صغير ورقم" },
} satisfies Record<string, Text>;

/** The API asks the same of a new password. */
export const NEW_PASSWORD: Rules[string] = {
  ok: (password) => password.length >= 8 && [/[A-Z]/, /[a-z]/, /[0-9]/].every((kind) => kind.test(password)),
  say: SAY.rule,
};
