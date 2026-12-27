import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { Lang } from "@/lib/shop/lang";
import { inShop } from "@/test/in-shop";
import { AREAS, SHOP } from "./cairo";
import { cameraOf, HALF, RADIUS } from "./camera";
import { DeliveryMap } from "./delivery-map";
import { namesOf } from "./names-on-map";
import { type Point, roadOf } from "./road";
import { wideOf } from "./wide-names";

describe.each(AREAS.map((area) => [area.name.en, area] as const))("the map of %s", (_, area) => {
  const camera = cameraOf(area), road = roadOf(area);
  const seen = ({ x, y }: Point) => ({ x: (x - camera.x) * camera.zoom, y: (y - camera.y) * camera.zoom });

  it("shows the whole orange, the shop and the road", () => {
    const door = seen(area);
    expect(Math.abs(door.x) + RADIUS).toBeLessThanOrEqual(HALF.x);
    expect(Math.abs(door.y) + RADIUS).toBeLessThanOrEqual(HALF.y);
    for (const point of [SHOP, ...road.points].map(seen)) {
      expect(Math.abs(point.x)).toBeLessThan(HALF.x);
      expect(Math.abs(point.y)).toBeLessThan(HALF.y);
    }
  });

  it("does not put the orange on the shop", () => {
    const door = seen(area), shop = seen(SHOP);
    expect(Math.hypot(door.x - shop.x, door.y - shop.y)).toBeGreaterThan(RADIUS + 2.6);
  });

  it("has a road from the shop to the door, and a sensible time", () => {
    expect(Math.hypot(road.at(0).x - SHOP.x, road.at(0).y - SHOP.y)).toBeLessThan(3);
    expect(Math.hypot(road.at(1).x - area.x, road.at(1).y - area.y)).toBeLessThan(3);
    expect(road.length).toBeGreaterThan(0);
    expect(area.minutes).toBeGreaterThanOrEqual(20);
    expect(area.minutes).toBeLessThanOrEqual(90);
  });

  it.each(["en", "ar"] as const)("writes other names (%s) only where they are free", (lang) => {
    const names = namesOf(area, AREAS, lang);
    expect(names.map((name) => name.area)).not.toContain(area);
    const door = seen(area);
    for (const { area: other } of names) {
      const dot = seen(other);
      expect(Math.abs(dot.y)).toBeLessThan(HALF.y - 3);
      expect(Math.hypot(dot.x - door.x, dot.y - door.y)).toBeGreaterThan(RADIUS);
    }
  });

  it("has a measured name, so that it can be as large as possible", () => {
    for (const lang of ["en", "ar"] as const) expect(wideOf(area.id, "", lang)).toBeGreaterThan(0);
  });
});

describe("the section", () => {
  beforeEach(() => {
    vi.stubGlobal("matchMedia", () => ({ matches: true }));
    vi.stubGlobal("requestAnimationFrame", (run: FrameRequestCallback) => setTimeout(() => run(performance.now()), 16));
    vi.stubGlobal("cancelAnimationFrame", clearTimeout);
    vi.stubGlobal("IntersectionObserver", class { observe() {} disconnect() {} });
    vi.useFakeTimers();
  });
  afterEach(() => { vi.useRealTimers(); vi.unstubAllGlobals(); });

  const show = (lang: Lang = "en") => {
    render(inShop(lang, <DeliveryMap />));
    act(() => { vi.advanceTimersByTime(50); });
    return screen.getByRole("heading", { level: 2 }).closest("section")!;
  };
  const choose = (name: string) => { fireEvent.click(screen.getByRole("radio", { name })); act(() => { vi.advanceTimersByTime(50); }); };

  it("writes the names around the area of the order, also when the top bar has another area", () => {
    const heliopolis = AREAS.find(({ id }) => id === "heliopolis")!;
    const { container } = render(inShop("en", <DeliveryMap to={heliopolis}>the order</DeliveryMap>));
    act(() => { vi.advanceTimersByTime(50); });
    const written = [...container.querySelectorAll("svg text")].map((text) => text.textContent);
    expect(written).toEqual([...namesOf(heliopolis, AREAS, "en").map(({ area }) => area.name.en), "Organick", "Heliopolis"]);
  });

  it("answers with the name and the time of the area that you choose", () => {
    show();
    choose("Maadi");
    const maadi = AREAS.find(({ id }) => id === "maadi")!;
    expect(screen.getByRole("heading", { level: 2 }).textContent).toBe(`Maadi in ${maadi.minutes} minutes`);
  });

  it("puts the orange at the door at once when you do not like movement", () => {
    const section = show();
    choose("Giza");
    expect(section.querySelector("b")!.dataset.arrived).toBe("true");
    expect(section.querySelector("b")!.textContent).toBe(String(AREAS.find(({ id }) => id === "giza")!.minutes));
  });

  it("speaks Arabic, also in the numbers", () => {
    show("ar");
    choose("الجيزة");
    expect(screen.getByRole("heading", { level: 2 }).textContent).toMatch(/^الجيزة في [٠-٩]+ دقيقة$/);
  });

  it("finds an area in both languages, and says it when there is none", () => {
    show();
    const areas = within(screen.getByRole("radiogroup"));
    const search = screen.getByRole("searchbox");
    fireEvent.change(search, { target: { value: "zam" } });
    expect(areas.getAllByRole("radio")).toHaveLength(1);
    fireEvent.change(search, { target: { value: "الزمالك" } });
    expect(areas.getByRole("radio", { name: "Zamalek" })).toBeTruthy();
    fireEvent.change(search, { target: { value: "Alexandria" } });
    expect(areas.queryAllByRole("radio")).toHaveLength(0);
    expect(areas.getByRole("status").textContent).toContain("do not deliver there yet");
  });

  it("shows the areas, names and minutes that the shop gives", () => {
    render(inShop("en", <DeliveryMap />, { shop: { areas: [{ id: "giza", name: { en: "Giza City", ar: "الجيزة" }, minutes: 33 }, { id: "atlantis", name: { en: "Atlantis", ar: "أطلانطس" }, minutes: 9 }] } }));
    act(() => { vi.advanceTimersByTime(50); });
    expect(screen.getAllByRole("radio")).toHaveLength(1);
    expect(screen.getByRole("heading", { level: 2 }).textContent).toBe("Giza City in 33 minutes");
  });

  it("keeps the credit of the map and its link", () => {
    for (const lang of ["en", "ar"] as const) {
      show(lang);
      expect(screen.getByRole("link", { name: /OpenStreetMap/ }).getAttribute("href")).toBe("https://www.openstreetmap.org/copyright");
      cleanup();
    }
  });
});
