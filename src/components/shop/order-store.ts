/** Remembers the choices of this browser tab, so that another language or a reload does not lose them. What is in the order is in basket.ts. */

export interface SavedOrder {
  area: string;
  /** The breakfast that is chosen in the main banner of the home page, and if its paper is folded. */
  banner: { wrap: string | null; folded: boolean };
}

export const EMPTY_ORDER: SavedOrder = { area: "dokki", banner: { wrap: null, folded: false } };

const KEY = "og_order";
const listeners = new Set<() => void>();
let current: SavedOrder | null = null;

const isRecord = (value: unknown): value is Record<string, unknown> => typeof value === "object" && value !== null && !Array.isArray(value);

function isOrder(value: unknown): value is SavedOrder {
  if (!isRecord(value)) return false;
  const { area, banner } = value;
  return typeof area === "string"
    && isRecord(banner) && (banner.wrap === null || typeof banner.wrap === "string") && typeof banner.folded === "boolean";
}

function load(): SavedOrder {
  try {
    const saved: unknown = JSON.parse(sessionStorage.getItem(KEY) ?? "null");
    return isOrder(saved) ? saved : EMPTY_ORDER;
  } catch {
    return EMPTY_ORDER;
  }
}

export const orderStore = {
  read: () => (current ??= load()),
  readOnServer: () => EMPTY_ORDER,
  change(next: (order: SavedOrder) => SavedOrder) {
    current = next(orderStore.read());
    try {
      sessionStorage.setItem(KEY, JSON.stringify(current));
    } catch {
      // Private browsing can refuse storage. The order still works until the page closes
    }
    listeners.forEach((notify) => notify());
  },
  subscribe(notify: () => void) {
    listeners.add(notify);
    return () => void listeners.delete(notify);
  },
};
