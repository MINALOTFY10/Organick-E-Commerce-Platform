import { useCallback, useSyncExternalStore } from "react";
import { type Hours, isOpen } from "@/lib/shop/hours";

const EVERY = 30_000;

function everyHalfMinute(look: () => void) {
  const timer = setInterval(look, EVERY);
  return () => clearInterval(timer);
}

/** If the shop is open now. `atStart` is what the server saw when it made the page: the browser starts with the same, and then looks at the clock itself. */
export function useOpen(hours: Hours, atStart: boolean): boolean {
  const now = useCallback(() => isOpen(hours), [hours]);
  return useSyncExternalStore(everyHalfMinute, now, () => atStart);
}
