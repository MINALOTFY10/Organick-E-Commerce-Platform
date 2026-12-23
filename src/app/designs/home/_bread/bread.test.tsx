import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import type { Lang } from "../../_shared/lang";
import { ShopProvider } from "../../_shared/shop-provider";
import { OrderProvider } from "../_parts/order-provider";
import { Bread } from "./bread";
import { type BreadDesign, isBreadDesign } from "./designs";

vi.mock("next/navigation", () => ({ useRouter: () => ({ refresh: vi.fn() }) }));

function show(design: BreadDesign, { lang = "en", afterPink = false }: { lang?: Lang; afterPink?: boolean } = {}) {
  render(<ShopProvider initialLang={lang}><OrderProvider><Bread design={design} afterPink={afterPink} /></OrderProvider></ShopProvider>);
  return screen.getByRole("heading", { level: 2 }).closest("section")!;
}

const takeLoaves = (count: number) => {
  for (let i = 0; i < count; i++) fireEvent.click(screen.getByRole("button", { name: /^(Take a|Another) loaf/ }));
};

it("shows every hour but the eight, where the star stands", () => {
  const hours = (section: HTMLElement) => [...section.querySelectorAll("[aria-hidden] > b")].map((hour) => hour.textContent);
  expect(hours(show("Clock"))).toEqual(["1", "2", "3", "4", "5", "6", "7", "9", "10", "11", "12"]);
});

it("writes the hours in Arabic on the Arabic page", () => {
  expect(show("Clock", { lang: "ar" }).textContent).toContain("٩١٠١١١٢");
});

it("sends the long hand round once for every loaf", () => {
  const clock = show("Clock");
  takeLoaves(6);
  expect(clock.style.getPropertyValue("--rounds")).toBe("6");
});

it("does not put the pink clock under a pink section", () => {
  expect(show("Clock").dataset.paper).toBe("pink");
  cleanup();
  expect(show("Clock", { afterPink: true }).dataset.paper).toBe("blue");
});

it.each([["Oven", "--out"], ["Hands", "--near"]] as const)("stops moving the bread of %s after four loaves", (design, step) => {
  const section = show(design);
  takeLoaves(3);
  expect(section.style.getPropertyValue(step)).toBe("3");
  takeLoaves(3);
  expect(section.style.getPropertyValue(step)).toBe("4");
});

it("knows which designs exist", () => {
  expect(isBreadDesign("Oven")).toBe(true);
  expect(isBreadDesign("Toaster")).toBe(false);
  expect(isBreadDesign(undefined)).toBe(false);
});
