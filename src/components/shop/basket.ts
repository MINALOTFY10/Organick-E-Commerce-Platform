import type { Text } from "@/lib/shop/lang";

/**
 * The basket in the browser. It shows a change at once and tells the shop after that, one change at a time.
 * The shop's answer is the truth: what it refuses goes back. This tab remembers the basket, so that another page or language shows it at once.
 */

export interface Line {
  slug: string;
  /** From the shop. It is needed for food that the shop does not sell any more. */
  name?: Text;
  quantity: number;
  price: number;
  /** False when the shop does not have so many any more. It costs nothing then. */
  available: boolean;
}

export type Problem = "soldOut" | "notSaved";

export interface BasketState {
  lines: Line[];
  problem: Problem | null;
  /** If the shop has told what is in the basket. Before that, an empty basket may only be one that is not here yet. */
  shop: "waiting" | "answered" | "silent";
}

/** Both fail when the shop cannot be reached. */
export interface BasketServer {
  read: () => Promise<Line[]>;
  /** Sets the exact amount, so it is safe to ask it twice. */
  put: (slug: string, quantity: number) => Promise<{ lines: Line[]; soldOut: boolean }>;
}

const KEY = "og_basket";
const PROBLEM_MS = 6_000;
const LEAVING_MS = 300;
const EMPTY: BasketState = { lines: [], problem: null, shop: "waiting" };

const isLine = (value: unknown): value is Line => {
  const line = value as Line | null;
  return typeof line === "object" && line !== null && typeof line.slug === "string" && Number.isInteger(line.quantity) && Number.isFinite(line.price) && typeof line.available === "boolean";
};
const areLines = (value: unknown): value is Line[] => Array.isArray(value) && value.every(isLine);

function remembered(): { saved: Line[]; waiting: Line[] } {
  try {
    const { saved, waiting } = JSON.parse(sessionStorage.getItem(KEY) ?? "null");
    if (areLines(saved) && areLines(waiting)) return { saved, waiting };
  } catch {
    // Nothing there, or something that is not ours
  }
  return { saved: [], waiting: [] };
}

/** One line with its new amount, at its old place. */
const withLine = (lines: Line[], line: Line) =>
  lines.some(({ slug }) => slug === line.slug) ? lines.map((old) => (old.slug === line.slug ? line : old)) : [...lines, line];

/** The shop gives its lines in any order. On the page every food keeps its place, and a new one comes last. */
function inPlace(lines: Line[], before: Line[]): Line[] {
  const place = ({ slug }: Line) => { const at = before.findIndex((line) => line.slug === slug); return at < 0 ? before.length : at; };
  return [...lines].sort((a, b) => place(a) - place(b));
}

export function createBasket(server: BasketServer) {
  const listeners = new Set<() => void>();
  /** What the shop said last. */
  let saved: Line[] = [];
  /** Changes that the shop has not answered yet. */
  let waiting: Line[] = [];
  let state: BasketState | null = null;
  let busy = false;
  let shop: BasketState["shop"] = "waiting";
  let forget: ReturnType<typeof setTimeout> | undefined;

  const merge = (problem: Problem | null): BasketState => ({ lines: waiting.reduce(withLine, saved).filter(({ quantity }) => quantity > 0), problem, shop });

  function read(): BasketState {
    if (!state) {
      ({ saved, waiting } = remembered());
      state = merge(null);
    }
    return state;
  }

  function show(problem: Problem | null) {
    state = merge(problem);
    clearTimeout(forget);
    if (problem) forget = setTimeout(show, PROBLEM_MS, null);
    try {
      sessionStorage.setItem(KEY, JSON.stringify({ saved, waiting }));
    } catch {
      // Private browsing can refuse storage. The basket still works, only the next page starts without it
    }
    listeners.forEach((notify) => notify());
  }

  async function send(change: Line) {
    let problem = read().problem;
    try {
      const { lines, soldOut } = await server.put(change.slug, change.quantity);
      saved = inPlace(lines, read().lines);
      shop = "answered";
      if (soldOut) problem = "soldOut";
    } catch {
      // The browser also ends the question when the visitor leaves the page. Then this moment never passes, and the next page asks again
      await new Promise((resolve) => setTimeout(resolve, LEAVING_MS));
      problem = "notSaved";
    }
    // A newer amount of the same product may have come in the meantime. That one stays
    waiting = waiting.filter((other) => other !== change);
    show(problem);
  }

  async function talk(ask: boolean) {
    if (busy) return;
    busy = true;
    if (ask && waiting.length === 0) {
      try {
        saved = inPlace(await server.read(), read().lines);
        shop = "answered";
      } catch {
        // The last known basket stays on the page
        shop = "silent";
      }
      show(read().problem);
    }
    while (waiting.length > 0) await send(waiting[0]);
    busy = false;
  }

  return {
    read,
    readOnServer: () => EMPTY,
    subscribe(notify: () => void) {
      listeners.add(notify);
      return () => void listeners.delete(notify);
    },
    /** Sets the exact amount of one product. Zero takes it out. */
    set(line: Line) {
      read();
      waiting = withLine(waiting, line);
      show(null);
      void talk(false);
    },
    /** Asks the shop what is in the basket, or sends what is still waiting. */
    refresh() {
      read();
      void talk(true);
    },
  };
}

export type Basket = ReturnType<typeof createBasket>;

async function ask(change?: { slug: string; quantity: number }) {
  const answer = await fetch("/api/basket", change
    ? { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(change) }
    : { cache: "no-store" });
  const soldOut = answer.status === 409;
  if (!answer.ok && !soldOut) throw new Error(`The basket answered ${answer.status}.`);
  const { lines } = (await answer.json()) as { lines: Line[] };
  return { lines, soldOut };
}

export const shopServer: BasketServer = { read: async () => (await ask()).lines, put: (slug, quantity) => ask({ slug, quantity }) };
