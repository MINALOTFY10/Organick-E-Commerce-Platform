import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { inShop } from "@/test/in-shop";
import { MAKERS } from "@/lib/shop/makers";
import { isMakersDesign, MAKERS_DESIGNS, type MakersDesign } from "./designs";
import { Makers } from "./makers";

const show = (design: MakersDesign) =>
  render(inShop("en", <Makers design={design} mine={["nagy"]} />));

describe.each(MAKERS_DESIGNS)("the %s design", (design) => {
  it("shows the title, every maker, and a sticker on the maker behind your wrap", () => {
    show(design);
    screen.getByRole("heading", { level: 2, name: "Every bite has a name and an address" });
    for (const { name } of Object.values(MAKERS)) expect(screen.getAllByText(name.en).length).toBeGreaterThan(0);
    expect(screen.getAllByText("In your wrap")).toHaveLength(1);
  });
});

describe("one opens wide", () => {
  beforeEach(() => vi.stubGlobal("scrollBy", vi.fn()));
  const openNames = () => screen.getAllByRole("button", { expanded: true }).map((strip) => strip.textContent);

  it("opens the pressed maker and closes the one before", () => {
    show("Open");
    expect(openNames()).toEqual(["Nagy Dairy"]);

    fireEvent.click(screen.getByRole("button", { name: "Samir's Bean Pot" }));

    expect(openNames()).toEqual(["Samir's Bean Pot"]);
  });
});

it("knows which designs exist", () => {
  expect(isMakersDesign("Street")).toBe(true);
  expect(isMakersDesign("Carousel")).toBe(false);
  expect(isMakersDesign(undefined)).toBe(false);
});
