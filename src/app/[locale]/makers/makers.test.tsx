import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { Lang } from "@/lib/shop/lang";
import { MADE_BY, MAKERS, type MakerId } from "@/lib/shop/makers";
import { BUILT_IN_SHELF } from "@/lib/shop/shelf";
import { inShop } from "@/test/in-shop";
import { Facts } from "../products/_page/facts";
import { MakerPage } from "./[maker]/_page/maker-page";
import Page, { generateMetadata } from "./[maker]/page";
import { lookFrom } from "./_choice/choice";
import { MakersPosters } from "./_posters/makers-posters";

vi.mock("next-intl/server", () => ({ setRequestLocale: () => {}, getLocale: async () => "ar" }));
// No API: the pages show what is built in
vi.stubGlobal("fetch", vi.fn(async () => new Response(null, { status: 503 })));
afterEach(cleanup);

const show = async (maker: string, locale: Lang = "en") => render(inShop(locale, await Page({ params: Promise.resolve({ locale, maker }) })));
const foods = () => screen.getAllByRole("heading", { level: 3 }).map((one) => one.textContent!.trim());
const goesTo = (name: RegExp) => screen.getByRole("link", { name }).getAttribute("href");

describe("the page of one maker", () => {
  it("shows who it is and only the food of this maker, also without the API", async () => {
    await show("hoda");
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Hoda's Oven");
    screen.getByText("Bread, Shubra");
    expect(foods()).toEqual(["Feteer breakfast", "Whole wheat bread", "Cardamom rusk"]);
  });

  it("sells the food at once", async () => {
    await show("hoda", "ar");
    const bread = screen.getByRole("group", { name: "عيش قمح كامل" });
    fireEvent.click(within(bread).getByRole("button"));
    expect(await within(bread).findAllByRole("button")).toHaveLength(2);
  });

  it("leads to the next maker, around in a circle, and to all of them", async () => {
    const seen = new Set<string>();
    let maker = "nagy";
    while (!seen.has(maker)) {
      seen.add(maker);
      await show(maker);
      expect(goesTo(/All our makers/)).toBe("/en/makers");
      maker = goesTo(/Now meet/)!.replace("/en/makers/", "");
      cleanup();
    }
    expect([...seen].sort()).toEqual(Object.keys(MAKERS).sort());
  });

  it("has no empty shelf when the shop has none of the food now", () => {
    render(inShop("en", <MakerPage maker="samir" products={[]} />));
    expect(screen.queryByRole("heading", { name: /^From/ })).toBeNull();
  });

  it.each(["mina", "toString", "Hoda"])("does not exist for %s", async (maker) =>
    expect(show(maker)).rejects.toThrow("NEXT_HTTP_ERROR_FALLBACK;404"));

  it("tells search engines its name and both its addresses", async () => {
    const about = (maker: string) => generateMetadata({ params: Promise.resolve({ locale: "ar", maker }) });
    expect(await about("warda")).toMatchObject({
      title: "نحل وردة", alternates: { canonical: "/ar/makers/warda", languages: { en: "/en/makers/warda", ar: "/ar/makers/warda" } },
    });
    expect(await about("mina")).toEqual({ title: "الصفحة دي مش موجودة" });
  });
});

it("the posters lead to every maker", () => {
  render(inShop("ar", <MakersPosters makers={MAKERS} />));
  const links = screen.getAllByRole("link");
  expect(links.map((one) => one.getAttribute("href")).sort()).toEqual(Object.keys(MAKERS).map((maker) => `/ar/makers/${maker}`).sort());
  expect(links[0].textContent).toContain("ألبان ناجي");
});

it("opens the map for a look that does not exist", () => expect([lookFrom("Posters"), lookFrom("Wall"), lookFrom()]).toEqual(["Posters", "Map", "Map"]));

it("the name of the maker on the page of a product leads to the maker", () => {
  render(inShop("en", <Facts product={{ ...BUILT_IN_SHELF.products[0], maker: "samir" }} />));
  expect(goesTo(/Samir's Bean Pot/)).toBe("/en/makers/samir");
});

it("every maker makes food that the shop sells", () => {
  const sold = BUILT_IN_SHELF.products.map(({ slug }) => slug);
  for (const maker of Object.keys(MAKERS) as MakerId[]) expect(Object.keys(MADE_BY).filter((slug) => MADE_BY[slug] === maker), maker).not.toEqual([]);
  expect(Object.keys(MADE_BY).filter((slug) => !sold.includes(slug))).toEqual([]);
});
