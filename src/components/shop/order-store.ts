/** Remembers the order in this browser tab, so that another language or a reload does not lose it. Part 2 of step 5 puts the real basket here. */

export interface SavedOrder {
  area: string;
  /** Prices of the wraps, in the order they were folded. */
  wraps: number[];
  items: Record<string, number>;
  /** The breakfast that is chosen in the main banner of the home page, and if it is wrapped. */
  banner: { wrap: string | null; folded: boolean };
}

export const EMPTY_ORDER: SavedOrder = { area: "dokki", wraps: [], items: {}, banner: { wrap: null, folded: false } };

const KEY = "og_order";
const listeners = new Set<() => void>();
let current: SavedOrder | null = null;

const isRecord = (value: unknown): value is Record<string, unknown> => typeof value === "object" && value !== null && !Array.isArray(value);
const areNumbers = (values: unknown[]) => values.every((value) => Number.isFinite(value));

function isOrder(value: unknown): value is SavedOrder {
  if (!isRecord(value)) return false;
  const { area, wraps, items, banner } = value;
  return typeof area === "string"
    && Array.isArray(wraps) && areNumbers(wraps)
    && isRecord(items) && areNumbers(Object.values(items))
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
