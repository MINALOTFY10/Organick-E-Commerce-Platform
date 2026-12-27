import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import type { Lang } from "@/lib/shop/lang";
import { inShop } from "@/test/in-shop";
import { SmallPrint } from "./_parts/small-print";
import { PRIVACY } from "./privacy/say";
import { TERMS } from "./terms/say";

afterEach(cleanup);

describe.each([["privacy", PRIVACY], ["terms", TERMS]] as const)("the page about %s", (_, page) => {
  it.each(["en", "ar"] as const)("says first that this is a demo, and has every text in this language (%s)", (lang: Lang) => {
    render(inShop(lang, <SmallPrint page={page} />));
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe(page.title[lang]);
    const [first] = screen.getAllByRole("heading", { level: 2 });
    expect(first.closest("section")!.textContent).toContain({ en: "This shop is a demo", ar: "المحل ده تجربة" }[lang]);
    expect(screen.getByRole("time").textContent).toMatch(/2026|٢٠٢٦/);
    expect(screen.getAllByRole("heading", { level: 2 })).toHaveLength(page.parts.length);
    for (const { heading, texts } of page.parts) for (const text of [heading, ...texts]) expect(text.ar).toMatch(/[ء-ي]/);
  });

  it("leads to the page to write to the shop", () => {
    render(inShop("en", <SmallPrint page={page} />));
    expect(within(screen.getByRole("article")).getByRole("link", { name: "Write to us" }).getAttribute("href")).toBe("/en/contact");
  });
});

describe("what the privacy page promises", () => {
  const text = PRIVACY.parts.flatMap(({ texts }) => texts.map(({ en }) => en)).join(" ");
  // If the shop starts to use another helper or keeps something longer, this page must change with it
  it("names every company that gets something", () => { for (const name of ["Vercel", "Neon", "Mailjet", "Cloudinary", "Unsplash"]) expect(text).toContain(name); });
  it("knows how long a cookie stays", () => { for (const time of ["30 days", "one year"]) expect(text).toContain(time); });
});
