import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { ShopProvider } from "../../_shared/shop-provider";
import { Bread } from "../_bread/bread";
import { BREAD_DESIGNS } from "../_bread/designs";
import { OrderProvider } from "../_parts/order-provider";
import { BREAD, ORANGES } from "./posters";
import { ORANGES_DESIGNS } from "../_oranges/designs";
import { Oranges } from "../_oranges/oranges";

vi.mock("next/navigation", () => ({ useRouter: () => ({ refresh: vi.fn() }) }));

describe.each([
  ...ORANGES_DESIGNS.map((design) => ({ name: `orange season (${design})`, section: <Oranges design={design} />, poster: ORANGES })),
  ...BREAD_DESIGNS.map((design) => ({ name: `bread by eight (${design})`, section: <Bread design={design} afterPink={false} />, poster: BREAD })),
])("the $name banner", ({ section, poster }) => {
  it("takes one with the star, and gives it back without losing the keyboard", () => {
    render(<ShopProvider initialLang="en"><OrderProvider>{section}</OrderProvider></ShopProvider>);
    screen.getByRole("heading", { level: 2, name: poster.title.en });

    fireEvent.click(screen.getByRole("button", { name: new RegExp(poster.take.en) }));
    expect(screen.getByRole("status").textContent).toBe("1 in your order");

    fireEvent.click(screen.getByRole("button", { name: "Take one out" }));
    expect(screen.getByRole("status").textContent).toBe("");
    expect(document.activeElement).toBe(screen.getByRole("button", { name: new RegExp(poster.take.en) }));
  });
});
