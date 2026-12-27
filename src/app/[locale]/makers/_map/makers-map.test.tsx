import { fireEvent, render, screen, within } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { MAKERS, type MakerId } from "@/lib/shop/makers";
import type { Lang } from "@/lib/shop/lang";
import { inShop } from "@/test/in-shop";
import { MakersMap } from "./makers-map";
import { CAIRO, SHOP, SPOTS } from "./north-egypt";

const IDS = Object.keys(MAKERS) as MakerId[];
const page = (lang: Lang = "en") => inShop(lang, <MakersMap makers={MAKERS} />);
const roads = (container: Element) => [...container.querySelectorAll("path[data-chosen]")].map((path) => path.getAttribute("d"));

describe("the roads", () => {
  it.each(IDS)("run from %s to the shop", (id) => {
    const { on, x, y, road } = SPOTS[id], end = on === "cairo" ? SHOP : CAIRO;
    const numbers = road.match(/-?[\d.]+/g)!.map(Number);
    expect(numbers.slice(0, 2)).toEqual([x, y]);
    expect(numbers.slice(-2)).toEqual([end.x, end.y]);
  });
});

describe("the map of the makers", () => {
  it("lets you choose one of five, and one is chosen from the start", () => {
    render(page());
    const choice = within(screen.getByRole("radiogroup"));
    expect(choice.getAllByRole("radio")).toHaveLength(5);
    expect(choice.getAllByRole("radio", { checked: true })).toHaveLength(1);
    // One group, so the arrow keys go from maker to maker
    expect(new Set(choice.getAllByRole("radio").map((radio) => (radio as HTMLInputElement).name)).size).toBe(1);
  });

  it.each(IDS)("shows the road, the words and the page of %s", (id) => {
    const { container } = render(page());
    const { name, place, craft } = MAKERS[id];
    fireEvent.click(screen.getByRole("radio", { name: new RegExp(`${place.en}.*${name.en}`) }));
    expect(roads(container)).toEqual([SPOTS[id].road]);
    const answer = screen.getByRole("heading", { level: 2, name: name.en }).closest("article")!;
    expect(answer.textContent).toContain(craft.en);
    expect(answer.textContent).toContain(place.en);
    expect(within(answer).getByRole("link").getAttribute("href")).toBe(`/en/makers/${id}`);
  });

  it("leads to all five without a choice, in both languages", () => {
    for (const lang of ["en", "ar"] as const) {
      const { unmount } = render(page(lang));
      const all = within(screen.getByRole("list")).getAllByRole("link");
      expect(all.map((link) => link.getAttribute("href")).toSorted()).toEqual(IDS.map((id) => `/${lang}/makers/${id}`).toSorted());
      for (const id of IDS) expect(all.some((link) => link.textContent!.includes(MAKERS[id].name[lang]))).toBe(true);
      unmount();
    }
  });

  it("has the map, the names and one title before any script runs", () => {
    const html = renderToString(page("ar"));
    for (const id of IDS) expect(html).toContain(MAKERS[id].place.ar);
    for (const { road } of Object.values(SPOTS)) expect(html).toContain(road);
    expect(html.match(/<h1/g)).toHaveLength(1);
  });

  it("says where the map comes from", () => {
    render(page());
    expect(screen.getByRole("link", { name: /OpenStreetMap/ }).getAttribute("href")).toBe("https://www.openstreetmap.org/copyright");
  });
});
