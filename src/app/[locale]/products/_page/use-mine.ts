import { useEffect, useState } from "react";
import type { Mine } from "@/lib/shop/mine";

/** Nothing until the shop has answered. When it does not answer, the page works without it. */
export function useMine(id?: string) {
  const [mine, setMine] = useState<Mine>();
  useEffect(() => {
    if (!id) return;
    const stop = new AbortController();
    fetch(`/api/mine/${id}`, { signal: stop.signal })
      .then((answer) => (answer.ok ? answer.json() : undefined))
      .then(setMine, () => {});
    return () => stop.abort();
  }, [id]);
  return { mine, change: (part: Partial<Mine>) => setMine((now) => now && { ...now, ...part }) };
}
