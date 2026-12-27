import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { orderStatus } from "@/actions/account-order-actions";
import { isComing } from "./status";

const EVERY = 30_000;

/**
 * Keeps an open order page true: while the order still comes, it asks the shop where it is and draws the page again
 * when it moved. A page that nobody looks at does not ask. It asks as soon as the visitor comes back.
 */
export function useLiveStatus(id: string, status: string) {
  const { refresh } = useRouter();
  useEffect(() => {
    if (!isComing(status)) return;
    let asks = false, left = false;
    const ask = async () => {
      if (asks || document.visibilityState === "hidden") return;
      asks = true;
      // No answer changes nothing: the page stays, and asks again later
      const now = await orderStatus(id).catch(() => null);
      asks = false;
      if (now && now !== status && !left) refresh();
    };
    const timer = setInterval(ask, EVERY);
    document.addEventListener("visibilitychange", ask);
    return () => { left = true; clearInterval(timer); document.removeEventListener("visibilitychange", ask); };
  }, [id, status, refresh]);
}
