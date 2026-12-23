import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { ShopProvider } from "../../_shared/shop-provider";
import { OrderProvider } from "../_parts/order-provider";
import { Banner } from "./banner";
import { BREAD, ORANGES } from "./posters";
import { Sunrise } from "./sunrise";

vi.mock("next/navigation", () => ({ useRouter: () => ({ refresh: vi.fn() }) }));

describe.each([
  { name: "orange season", Section: Sunrise, poster: ORANGES },
  { name: "bread by eight", Section: Banner, poster: BREAD },
])("the $name banner", ({ Section, poster }) => {
  it("takes one with the star, and gives it back without losing the keyboard", () => {
    render(<ShopProvider initialLang="en"><OrderProvider><Section poster={poster} /></OrderProvider></ShopProvider>);
    screen.getByRole("heading", { level: 2, name: poster.title.en });

    fireEvent.click(screen.getByRole("button", { name: new RegExp(poster.take.en) }));
    expect(screen.getByRole("status").textContent).toBe("1 in your order");

    fireEvent.click(screen.getByRole("button", { name: "Take one out" }));
    expect(screen.getByRole("status").textContent).toBe("");
    expect(document.activeElement).toBe(screen.getByRole("button", { name: new RegExp(poster.take.en) }));
  });
});
