import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { createBasket, type BasketServer, type Line } from "./basket";

const line = (slug: string, quantity: number, price = 10): Line => ({ slug, quantity, price, available: true });

/** A shop with a shelf. Each question waits until the test answers it. */
function shelf(start: Line[] = [], stock = 99) {
  let lines = start;
  const questions: { ask: string; answer: () => Promise<void>; fail: () => Promise<void> }[] = [];
  const later = <T,>(ask: string, value: () => T) => new Promise<T>((resolve, reject) => {
    const settle = (end: () => void) => async () => { end(); await new Promise((done) => setTimeout(done)); };
    questions.push({ ask, answer: settle(() => resolve(value())), fail: settle(() => reject(new Error("no connection"))) });
  });
  const server: BasketServer = {
    read: () => later("read", () => lines),
    put: (slug, quantity) => later(`${slug} ${quantity}`, () => {
      const soldOut = quantity > stock;
      if (!soldOut) lines = [...lines.filter((other) => other.slug !== slug), ...(quantity ? [line(slug, quantity)] : [])];
      return { lines, soldOut };
    }),
  };
  return { server, questions, asked: () => questions.map(({ ask }) => ask) };
}

const amounts = (basket: ReturnType<typeof createBasket>) => Object.fromEntries(basket.read().lines.map(({ slug, quantity }) => [slug, quantity]));

beforeEach(() => sessionStorage.clear());
afterEach(() => vi.useRealTimers());

describe("the basket", () => {
  it("shows a change at once, and keeps it when the shop says yes", async () => {
    const { server, questions } = shelf(), basket = createBasket(server);
    basket.set(line("oranges", 1));
    expect(amounts(basket)).toEqual({ oranges: 1 });
    await questions[0].answer();
    expect(amounts(basket)).toEqual({ oranges: 1 });
    expect(basket.read().problem).toBeNull();
  });

  it("asks one thing at a time, and only the last amount of many quick presses", async () => {
    const { server, questions, asked } = shelf(), basket = createBasket(server);
    for (const quantity of [1, 2, 3, 4]) basket.set(line("oranges", quantity));
    basket.set(line("eggs", 1));
    expect(asked()).toEqual(["oranges 1"]);
    await questions[0].answer();
    expect(amounts(basket)).toEqual({ oranges: 4, eggs: 1 });
    await questions[1].answer();
    await questions[2].answer();
    expect(asked()).toEqual(["oranges 1", "oranges 4", "eggs 1"]);
    expect(amounts(basket)).toEqual({ oranges: 4, eggs: 1 });
  });

  it("goes back when there is no more left, and says so", async () => {
    const { server, questions } = shelf([], 2), basket = createBasket(server);
    basket.set(line("oranges", 2));
    await questions[0].answer();
    basket.set(line("oranges", 3));
    await questions[1].answer();
    expect(amounts(basket)).toEqual({ oranges: 2 });
    expect(basket.read().problem).toBe("soldOut");
  });

  it("goes back when it could not be saved, and the next press starts clean", async () => {
    const { server, questions } = shelf(), basket = createBasket(server);
    basket.set(line("oranges", 1));
    await questions[0].fail();
    await vi.waitFor(() => expect(basket.read()).toMatchObject({ lines: [], problem: "notSaved" }));
    basket.set(line("oranges", 1));
    expect(basket.read().problem).toBeNull();
  });

  it("does not say it for ever", async () => {
    const { server, questions } = shelf(), basket = createBasket(server);
    basket.set(line("oranges", 1));
    vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] });
    void questions[0].fail();
    await vi.advanceTimersByTimeAsync(1_000);
    expect(basket.read().problem).toBe("notSaved");
    await vi.advanceTimersByTimeAsync(10_000);
    expect(basket.read().problem).toBeNull();
  });

  it("takes what the shop remembers when the page opens, such as what was added on another page", async () => {
    const { server, questions } = shelf([line("bread", 2, 45)]), basket = createBasket(server);
    basket.refresh();
    await questions[0].answer();
    expect(basket.read().lines).toEqual([line("bread", 2, 45)]);
  });

  it("knows if an empty basket is really empty", async () => {
    const { server, questions } = shelf(), basket = createBasket(server);
    basket.refresh();
    expect(basket.read()).toMatchObject({ lines: [], shop: "waiting" });
    await questions[0].fail();
    expect(basket.read()).toMatchObject({ lines: [], shop: "silent" });
    basket.refresh();
    await questions[1].answer();
    expect(basket.read()).toMatchObject({ lines: [], shop: "answered" });
  });

  it("keeps a change that is made while the page still asks", async () => {
    const { server, questions } = shelf([line("bread", 2)]), basket = createBasket(server);
    basket.refresh();
    basket.set(line("oranges", 1));
    await questions[0].answer();
    expect(amounts(basket)).toEqual({ bread: 2, oranges: 1 });
    await questions[1].answer();
    expect(amounts(basket)).toEqual({ bread: 2, oranges: 1 });
  });

  it("keeps every food in its place, whatever order the shop gives", async () => {
    // The shop puts the line that changed last at the end
    const { server, questions } = shelf([line("bread", 1), line("oranges", 1), line("eggs", 1)]), basket = createBasket(server);
    basket.refresh();
    await questions[0].answer();
    basket.set(line("bread", 2));
    await questions[1].answer();
    basket.set(line("honey", 1));
    await questions[2].answer();
    basket.set(line("oranges", 3));
    await questions[3].answer();
    expect(basket.read().lines.map(({ slug }) => slug)).toEqual(["bread", "oranges", "eggs", "honey"]);
  });

  it("removes a line at zero", async () => {
    const { server, questions } = shelf([line("bread", 1)]), basket = createBasket(server);
    basket.refresh();
    await questions[0].answer();
    basket.set(line("bread", 0));
    expect(basket.read().lines).toEqual([]);
  });
});

describe("the next page in this tab", () => {
  it("shows the basket before the shop answers, and it stays when the shop does not answer", async () => {
    const first = shelf(), before = createBasket(first.server);
    before.set(line("oranges", 2));
    await first.questions[0].answer();

    const second = shelf(), after = createBasket(second.server);
    expect(amounts(after)).toEqual({ oranges: 2 });
    after.refresh();
    await second.questions[0].fail();
    expect(after.read()).toEqual({ lines: [line("oranges", 2)], problem: null, shop: "silent" });
  });

  it("sends a change again that the page before could not finish", async () => {
    createBasket(shelf().server).set(line("oranges", 2));
    const { server, asked } = shelf(), after = createBasket(server);
    after.refresh();
    expect(amounts(after)).toEqual({ oranges: 2 });
    expect(asked()).toEqual(["oranges 2"]);
  });

  it("keeps a change that was cut off because the visitor left the page", async () => {
    const first = shelf();
    createBasket(first.server).set(line("oranges", 2));
    // The browser ends the question when the page closes. After that, nothing on the old page runs any more
    vi.useFakeTimers({ toFake: ["setTimeout"], now: 0 });
    void first.questions[0].fail();
    await vi.advanceTimersByTimeAsync(0);
    vi.clearAllTimers();
    vi.useRealTimers();

    const { server, asked } = shelf(), after = createBasket(server);
    after.refresh();
    expect(asked()).toEqual(["oranges 2"]);
  });

  it.each(["not json", "null", "7", '{"saved":3,"waiting":[]}', '{"saved":[{"slug":"oranges","quantity":"2"}],"waiting":[]}'])("starts empty when the memory is broken: %s", (memory) => {
    sessionStorage.setItem("og_basket", memory);
    expect(createBasket(shelf().server).read().lines).toEqual([]);
  });

  it("works in a browser that refuses storage", () => {
    const refuse = vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => { throw new Error("refused"); });
    const basket = createBasket(shelf().server);
    basket.set(line("oranges", 1));
    expect(amounts(basket)).toEqual({ oranges: 1 });
    refuse.mockRestore();
  });
});
