"use client";

import { reorderItems } from "@/actions/account-order-actions";
import { Button } from "@/components/form/button";
import { Trouble } from "@/components/form/trouble";
import { usePress } from "@/components/form/use-send";
import { useOrder } from "@/components/shop/use-order";
import { useRouter } from "@/i18n/navigation";
import type { Text } from "@/lib/shop/lang";
import { useLang } from "@/lib/shop/use-lang";

const AGAIN: Text = { en: "The same again", ar: "نفس الطلب تاني" };
const REFUSED = { title: { en: "This does not work", ar: "مش هينفع" }, text: { en: "Nothing of this order is for sale any more.", ar: "مفيش حاجة من الطلب ده بتتباع دلوقتي." } };

/** Puts the food of an old order in the basket, and goes there. */
export function OrderAgain({ id, kind }: { id: string; kind?: "main" | "second" | "quiet" }) {
  const { t } = useLang();
  const router = useRouter();
  const { refresh } = useOrder();
  const { send, busy, result } = usePress(() => reorderItems(id), { leaves: true, then: () => { refresh(); router.push("/basket"); } });
  return <><Button kind={kind} busy={busy} onClick={send}>{t(AGAIN)}</Button><Trouble result={result} refused={REFUSED} /></>;
}
