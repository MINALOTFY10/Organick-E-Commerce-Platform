import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { expect, it } from "vitest";
import { MESSAGES } from "@/i18n/messages";
import { inShop } from "@/test/in-shop";
import { WrapMaker } from "./wrap-maker";
import { WRAPS } from "./wraps";

const arabic = () => <NextIntlClientProvider locale="ar" messages={MESSAGES.ar}><WrapMaker /></NextIntlClientProvider>;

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
