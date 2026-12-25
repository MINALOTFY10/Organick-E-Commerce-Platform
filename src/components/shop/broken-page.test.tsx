import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import ErrorPage from "@/app/[locale]/error";
import { inShop } from "@/test/in-shop";

const WORDS = {
  en: { title: "Something broke", again: "Try again", home: /^Back to.the shop$/ },
  ar: { title: "في حاجة اتكسرت", again: "جرب تاني", home: "ارجع للمحل" },
};

const error = Object.assign(new Error("connect ECONNREFUSED 10.0.0.7:5432"), { digest: "2338194437" });
const log = vi.spyOn(console, "error").mockImplementation(() => {});
const retry = vi.fn();

beforeEach(() => { log.mockClear(); retry.mockClear(); });

describe.each(["en", "ar"] as const)("a page that broke (%s)", (lang) => {
  beforeEach(() => { render(inShop(lang, <ErrorPage error={error} retry={retry} />)); });

  it("says so in the language of the visitor", () => {
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(WORDS[lang].title);
  });

  it("tries again when the visitor asks, and not before", () => {
    expect(retry).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: WORDS[lang].again }));
    expect(retry).toHaveBeenCalledOnce();
  });

  it("goes home in the same language", () => {
    expect(screen.getByRole("link", { name: WORDS[lang].home })).toHaveAttribute("href", `/${lang}`);
  });

  it("logs the error, but does not show it to the visitor", () => {
    expect(log).toHaveBeenCalledWith(error);
    expect(document.body.textContent).not.toMatch(/ECONNREFUSED|2338194437/);
  });
});

it("gives the keyboard back to the star when the second try breaks too", () => {
  const page = inShop("en", <ErrorPage error={error} retry={retry} />);
  const { unmount } = render(page);
  const star = () => screen.getByRole("button", { name: "Try again" });
  expect(star()).not.toHaveFocus();
  fireEvent.click(star());
  // Next.js makes the page again
  unmount();
  render(page);
  expect(star()).toHaveFocus();
});

it("also takes something that is not an Error", () => {
  render(inShop("en", <ErrorPage error="a plain string" retry={retry} />));
  expect(log).toHaveBeenCalledWith("a plain string");
  expect(document.body.textContent).not.toContain("a plain string");
});
