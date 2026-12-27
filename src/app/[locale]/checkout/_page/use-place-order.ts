import { useRef, useState, useTransition } from "react";
import { type OrderAnswer, placeOrder } from "@/actions/place-order";
import { useOrder } from "@/components/shop/use-order";
import { useRouter } from "@/i18n/navigation";
import { NEW } from "./use-address";

/** Sends the order one time, and goes to the page after it. */
export function usePlaceOrder() {
  const router = useRouter();
  const { refresh } = useOrder();
  const [isSending, startSending] = useTransition();
  const [ordered, setOrdered] = useState(false);
  const [problem, setProblem] = useState<OrderAnswer["problem"]>();
  /** A new address that the shop saved before the order failed, and what the visitor wrote for it. */
  const kept = useRef<{ id: string; words: string } | null>(null);

  const send = (answers: FormData) => {
    if (isSending || ordered) return;
    const words = ["fullName", "phone", "area", "street"].map((name) => answers.get(name)).join("\n");
    if (answers.get("addressId") === NEW) answers.delete("addressId");
    if (!answers.has("addressId") && kept.current?.words === words) {
      answers.set("addressId", kept.current.id);
      answers.delete("area");
    }
    setProblem(undefined);
    startSending(async () => {
      // An answer that does not come back at all tells nothing about the order
      const { order, problem: found, addressId } = await placeOrder(answers).catch((): OrderAnswer => ({ problem: "unsure" }));
      if (addressId) kept.current = { id: addressId, words };
      if (order) {
        setOrdered(true);
        router.push(`/thanks/${order}`);
        return;
      }
      setProblem(found);
      if (found === "changed" || found === "unsure") refresh();
    });
  };
  return { send, busy: isSending || ordered, problem };
}
