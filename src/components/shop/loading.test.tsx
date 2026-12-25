import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { inShop } from "@/test/in-shop";
import { Loading } from "./loading";

it.each([["en", "On its way"], ["ar", "جاي في السكة"]] as const)("tells a screen reader to wait (%s)", (lang, words) => {
  render(inShop(lang, <Loading />));
  expect(screen.getByRole("status")).toHaveTextContent(words);
  expect(screen.queryByRole("img")).toBeNull();
});
