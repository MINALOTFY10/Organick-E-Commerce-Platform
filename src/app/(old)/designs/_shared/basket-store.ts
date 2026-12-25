/** Keeps the preview basket in this browser, shared by all six designs. */

import { SAMPLE_BASKET, type Basket } from "./basket";

const KEY = "og_design_basket";
const listeners = new Set<() => void>();
let current: Basket | null = null;

function load(): Basket {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(KEY) ?? "null");
    return saved && typeof saved === "object" ? (saved as Basket) : SAMPLE_BASKET;
  } catch {
    return SAMPLE_BASKET;
  }
}

export const basketStore = {
  read: () => (current ??= load()),
  readOnServer: () => SAMPLE_BASKET,
  write(basket: Basket) {
    current = basket;
    try {
      localStorage.setItem(KEY, JSON.stringify(basket));
    } catch {
      // Private browsing can refuse storage. The basket still works until the tab closes.
    }
    listeners.forEach((notify) => notify());
  },
  subscribe(notify: () => void) {
    listeners.add(notify);
    return () => void listeners.delete(notify);
  },
};
