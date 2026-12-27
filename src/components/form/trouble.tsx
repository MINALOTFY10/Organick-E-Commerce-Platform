import type { Text } from "@/lib/shop/lang";
import { useLang } from "@/lib/shop/use-lang";
import type { ActionResult } from "@/types/action-result";
import { Message } from "./message";

interface News { title: Text; text: Text }

const SAY = {
  silent: { title: { en: "The shop does not answer", ar: "المحل مش بيرد" }, text: { en: "Nothing is lost. Try again in a moment.", ar: "مفيش حاجة ضاعت. جرّب كمان شوية." } },
  wait: { title: { en: "That was a lot of tries", ar: "جرّبت كتير" }, text: { en: "Wait a minute, and try again.", ar: "استنى دقيقة وجرّب تاني." } },
  signIn: { title: { en: "Please sign in again", ar: "ادخل تاني لو سمحت" }, text: { en: "You were away for a while.", ar: "بقالك شوية بعيد." } },
} satisfies Record<string, News>;

/** Says why something did not work. `refused` is what this form says when the shop understood it and said no. */
export function Trouble({ result, refused }: { result: ActionResult | undefined; refused: News & { signedOut?: false } }) {
  const { t } = useLang();
  if (!result || result.success) return null;
  const status = result.status ?? 0;
  const { title, text } = status === 429 ? SAY.wait : status === 401 && refused.signedOut !== false ? SAY.signIn : status >= 400 && status < 500 ? refused : SAY.silent;
  return <Message kind="bad" title={t(title)}>{t(text)}</Message>;
}
