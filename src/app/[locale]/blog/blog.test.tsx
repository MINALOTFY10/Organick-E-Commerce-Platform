import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { Lang } from "@/lib/shop/lang";
import { BUILT_IN_SHELF, type ShelfProduct } from "@/lib/shop/shelf";
import { inShop } from "@/test/in-shop";
import type Blog from "@/types/blog";
import { Stories } from "./_list/stories";
import { BREAD, posts } from "@/test/posts";
import { Silent } from "./_parts/silent";
import { foodNamedIn } from "./_post/named-food";
import { nextAfter } from "./_post/next-after";
import { Post } from "./_post/post";
import { postData } from "./[slug]/post-data";

const refresh = vi.hoisted(() => vi.fn());
vi.mock("next/navigation", async (original) => ({ ...(await original<typeof import("next/navigation")>()), useRouter: () => ({ refresh }), usePathname: () => "/en/blog" }));

const { products } = BUILT_IN_SHELF;
const food = (...slugs: string[]) => slugs.map((slug) => products.find((one) => one.slug === slug)!);
const slugsOf = (found: ShelfProduct[]) => found.map(({ slug }) => slug);
const link = (name: string) => screen.getByRole("link", { name });

beforeEach(() => {
  vi.stubGlobal("matchMedia", () => ({ matches: true }));
  vi.stubGlobal("IntersectionObserver", class { observe() {} disconnect() {} });
});
afterEach(() => { cleanup(); vi.unstubAllGlobals(); });

describe("the list", () => {
  const show = (count: number, lang: Lang = "en") => render(inShop(lang, <Stories posts={posts(count)} />));
  const titles = () => screen.getAllByRole("link").map(({ textContent }) => textContent);

  it("shows one post, and nothing about older ones", () => {
    show(1);
    expect(link("Post 0")).toHaveAttribute("href", "/en/blog/post-0");
    expect(screen.queryByRole("list")).toBeNull();
  });

  it("shows five big ones, and the rest as lines, in the same order", () => {
    show(20);
    expect(titles()).toEqual(posts(20).map(({ title }) => title.en));
    expect(within(screen.getByRole("list")).getAllByRole("listitem")).toHaveLength(15);
  });

  it("is in Arabic, with Arabic dates", () => {
    show(1, "ar");
    expect(link("حكاية 0")).toHaveAttribute("href", "/ar/blog/post-0");
    // Half past midnight in Cairo is the next day
    expect(screen.getByText("٢٧ ديسمبر")).toBeInTheDocument();
  });

  it("shows the English as English where there is no Arabic", () => {
    const [post] = posts(1);
    render(inShop("ar", <Stories posts={[{ ...post, title: { en: "Honey", ar: null } }]} />));
    expect(screen.getByRole("heading", { name: "Honey" })).toHaveAttribute("lang", "en");
    expect(screen.getByRole("heading", { name: "Honey" })).toHaveAttribute("dir", "ltr");
  });

  it("says something kind when there is nothing to read", () => {
    show(0);
    expect(screen.getByRole("heading", { level: 1 })).toBeInTheDocument();
    expect(screen.getByRole("link")).toHaveAttribute("href", "/en/products");
  });
});

describe("a post", () => {
  const show = (post: Partial<Blog> = {}, lang: Lang = "en", all: Blog[] = []) => render(inShop(lang, <Post post={{ ...BREAD, ...post }} food={[]} next={nextAfter(all, BREAD.slug)} />));

  it("shows each kind of text, and never as HTML", () => {
    show();
    expect(screen.getByRole("heading", { level: 1, name: "Fresh until Friday" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: "Never the fridge" })).toBeInTheDocument();
    expect(screen.getByText("Whole wheat bread and <b>Raw honey</b> belong together.")).toBeInTheDocument();
    expect(screen.getByText("Only in English.").closest("blockquote")).not.toBeNull();
    const [steps, points] = screen.getAllByRole("list");
    expect(steps.tagName).toBe("OL");
    expect(within(steps).getAllByRole("listitem").map(({ textContent }) => textContent)).toEqual(["Slice it", "Freeze it"]);
    expect(points.tagName).toBe("UL");
  });

  it("marks each text that has no Arabic yet as English", () => {
    show({}, "ar");
    expect(screen.getByText("اشتريه سخن.")).not.toHaveAttribute("lang");
    expect(screen.getByText("Only in English.")).toHaveAttribute("dir", "ltr");
    expect(screen.getByText("A cloth")).toHaveAttribute("lang", "en");
  });

  it("names the author, but not the shop itself", () => {
    show();
    expect(screen.queryByText(/Organick/)).toBeNull();
    cleanup();
    show({ author: "Mona" });
    expect(screen.getByText(/Mona/)).toBeInTheDocument();
  });

  it("sells the food at once", () => {
    render(inShop("en", <Post post={BREAD} food={food("forest-honey")} />));
    fireEvent.click(screen.getByRole("button", { name: /Raw honey/ }));
    expect(screen.getByRole("button", { name: /Raw honey, EGP/ })).toHaveTextContent("1");
  });

  it("leads to the next older post, and from the last one to the newest", () => {
    const all = posts(3);
    expect(nextAfter(all, "post-0")).toBe(all[1]);
    expect(nextAfter(all, "post-2")).toBe(all[0]);
    expect(nextAfter(all, "not-there-yet")).toBe(all[0]);
    expect(nextAfter(posts(1), "post-0")).toBeUndefined();
  });
});

describe("the food that a text names", () => {
  const named = (text: string, lang: Lang = "en") => slugsOf(foodNamedIn([{ text, lang }], products));

  it("is found by its full name, in the order of the text", () => {
    expect(named("Butter? No: raw honey. Then Whole-wheat bread!")).toEqual(["forest-honey", "whole-wheat-bread"]);
    expect(named("honey and bread")).toEqual([]);
  });

  it("does not mind capital letters", () => {
    expect(named("A glass of black tea")).toEqual(["black-tea"]);
    expect(named("A glass of Black tea")).toEqual(["black-tea"]);
  });

  it("is found with an Arabic \"and\" joined to it", () => expect(named("سبكها مع توم وزيت زيتون بكر", "ar")).toEqual(["garlic", "olive-oil"]));

  it("is found only as whole words", () => {
    expect(named("mangoesque")).toEqual([]);
    expect(named("موزع", "ar")).toEqual([]);
  });

  it("does not mind how an Arabic letter is written", () => expect(named("بصل احمر", "ar")).toEqual(["red-onions"]));

  it("is looked for in the language of the text", () => expect(named("Mangoes", "ar")).toEqual([]));

  it("stands there once, and not when it is sold out", () => {
    expect(named("Garlic, garlic, garlic")).toEqual(["garlic"]);
    expect(foodNamedIn([{ text: "Garlic", lang: "en" }], food("garlic").map((one) => ({ ...one, soldOut: true })))).toEqual([]);
  });

  it("does not make a name out of two texts", () => expect(foodNamedIn([{ text: "Black", lang: "en" }, { text: "tea", lang: "en" }], products)).toEqual([]));
});

describe("when the shop does not answer", () => {
  it("says so and tries again", () => {
    render(inShop("en", <Silent />));
    expect(screen.getByRole("heading", { level: 1 })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button"));
    expect(refresh).toHaveBeenCalled();
  });
});

describe("what search engines read about a post", () => {
  it("is in the language of the page", () => {
    const data = postData(BREAD, "ar");
    expect(data).toMatchObject({ "@type": "BlogPosting", headline: "طازة لحد الجمعة", datePublished: BREAD.publishDate, author: { "@type": "Organization" } });
    expect(data.url).toMatch(/\/ar\/blog\/keep-bread-fresh$/);
    expect(data.image).toMatch(/^https:\/\/images\.unsplash\.com\/.+w=1200/);
  });

  it("names a person as the author", () => expect(postData({ ...BREAD, author: "Mona" }, "en").author).toMatchObject({ "@type": "Person", name: "Mona" }));
});
