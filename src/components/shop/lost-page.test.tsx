import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { inShop } from "@/test/in-shop";
import { LostPage } from "./lost-page";

const WORDS = {
  en: { title: "Someone ate this page", address: "does not exist", home: /^Back to.the shop$/ },
  ar: { title: "حد أكل الصفحة دي", address: "مش موجود", home: "ارجع للمحل" },
};

describe.each(["en", "ar"] as const)("the page for an address that does not exist (%s)", (lang) => {
  it("says so in the language of the visitor", () => {
    render(inShop(lang, <LostPage />));
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(WORDS[lang].title);
    expect(screen.getByText(WORDS[lang].address, { exact: false })).toBeInTheDocument();
  });

  it("goes home in the same language", () => {
    render(inShop(lang, <LostPage />));
    expect(screen.getByRole("link", { name: WORDS[lang].home })).toHaveAttribute("href", `/${lang}`);
  });

  it("does not read the picture out, because it says nothing new", () => {
    render(inShop(lang, <LostPage />));
    expect(screen.queryByRole("img")).toBeNull();
  });
});
