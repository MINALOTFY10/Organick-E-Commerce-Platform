import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import { inShop, nextPage, withoutGoods } from "@/test/in-shop";
import { WrapMaker } from "./wrap-maker";
import { WRAPS } from "./wraps";

const arabic = () => nextPage("ar", <WrapMaker />);

it("keeps the chosen breakfast when the page changes its language", () => {
  render(inShop("en", <WrapMaker />));
  fireEvent.click(screen.getByRole("radio", { name: new RegExp(WRAPS[1].name.en) }));
  cleanup();
  render(arabic());
  expect(screen.getByRole("radio", { name: new RegExp(WRAPS[1].name.ar) })).toBeChecked();
});

it("can still take the wrap out after the page changed its language", () => {
  render(inShop("en", <WrapMaker />));
  fireEvent.click(screen.getByRole("button", { name: /Wrap it/ }));
  cleanup();
  render(arabic());
  fireEvent.click(screen.getByRole("button", { name: "شيلها" }));
  expect(screen.getByRole("button", { name: /لفّها/ })).toBeInTheDocument();
});

it("is not wrapped any more when the shop refuses it", async () => {
  render(inShop("en", <WrapMaker />, { server: { read: async () => [], put: async () => ({ lines: [], soldOut: true }) } }));
  fireEvent.click(screen.getByRole("button", { name: /Wrap it/ }));
  await waitFor(() => screen.getByRole("button", { name: /Wrap it/ }));
  expect(screen.queryByText("Wrapped, and in your order.")).toBeNull();
});

it("says sold out in place of the star, and still lets you choose another breakfast", () => {
  render(inShop("en", <WrapMaker />, { shop: withoutGoods(WRAPS[0].slug) }));
  expect(screen.getByRole("button", { name: /Sold out/ })).toBeDisabled();
  fireEvent.click(screen.getByRole("radio", { name: new RegExp(WRAPS[1].name.en) }));
  expect(screen.getByRole("button", { name: /Wrap it/ })).toBeEnabled();
});

it("puts the breakfast in the basket under its own name", () => {
  const put = vi.fn(() => new Promise<never>(() => {}));
  render(inShop("en", <WrapMaker />, { server: { read: () => Promise.reject(new Error("asleep")), put } }));
  fireEvent.click(screen.getByRole("button", { name: /Wrap it/ }));
  return waitFor(() => expect(put).toHaveBeenCalledWith("taameya-breakfast", 1));
});
