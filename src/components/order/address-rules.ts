import type { Rules } from "@/components/form/use-checked";
import { toLatinDigits } from "@/lib/shop/lang";
import { SAY } from "./address-say";

/** What a new address needs. The API checks it again. */
export const ADDRESS: Rules = {
  fullName: { ok: (answer) => answer.length > 1, say: SAY.needName },
  phone: { ok: (answer) => /^01\d{9}$/.test(toLatinDigits(answer).replace(/\s/g, "")), say: SAY.needPhone },
  street: { ok: (answer) => answer.length > 3, say: SAY.needStreet },
};
