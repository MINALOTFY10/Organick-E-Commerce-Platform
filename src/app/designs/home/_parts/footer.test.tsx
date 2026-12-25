import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { COPY } from "../../_shared/copy";
import { ShopProvider } from "../../_shared/shop-provider";
import { DeliveryMap } from "../_map/delivery-map";
import { ORANGE } from "../_map/orange";
import { Footer } from "./footer";
import { OrderProvider } from "./order-provider";

vi.mock("next/navigation", () => ({ useRouter: () => ({ refresh: vi.fn() }) }));

describe.each(["en", "ar"] as const)("the footer (%s)", (lang) => {
  beforeEach(() => {
    vi.stubGlobal("matchMedia", () => ({ matches: true }));
    vi.stubGlobal("IntersectionObserver", class { observe() {} disconnect() {} });
    render(<ShopProvider initialLang={lang}><OrderProvider><DeliveryMap /><Footer /></OrderProvider></ShopProvider>);
    return () => vi.unstubAllGlobals();
  });
  const footer = () => screen.getByRole("contentinfo");

  it("has the orange of the map in the giant name", () => {
    const name = [...footer().querySelectorAll("p")].find((line) => line.textContent === COPY[lang].brand)!;
    expect(name.querySelector("img")?.getAttribute("src")).toContain(ORANGE.id);
  });

  it("hides the orange from a screen reader, because it is only a dot", () => {
    expect([...footer().querySelectorAll("img")].filter((image) => image.src.includes(ORANGE.id)).map((image) => image.alt)).toEqual([""]);
  });

  it("cuts its orange with its own outline, not with the one of the map", () => {
    const outlines = [...document.querySelectorAll("clipPath")].map(({ id }) => id);
    expect(outlines).toHaveLength(2);
    expect(new Set(outlines).size).toBe(2);
    expect(footer().querySelectorAll("clipPath")).toHaveLength(1);
  });

  it("tells the hours, how to pay, and that this is an example", () => {
    const text = footer().textContent;
    expect(text).toContain(COPY[lang].hours);
    expect(text).toContain({ en: "Pay with cash or card", ar: "ادفع كاش أو بالكارت" }[lang]);
    expect(text).toContain({ en: "A portfolio project.", ar: "مشروع تجريبي." }[lang]);
    expect(text).toContain("Unsplash");
  });
});
