import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import GlobalError from "@/app/global-error";

vi.mock("next/font/google", () => {
  const font = () => ({ variable: "font" });
  return { Rakkas: font, Tajawal: font };
});

const WORDS = {
  en: { title: "Something broke", again: "Try again", home: /^Back to.the shop$/, dir: "ltr" },
  ar: { title: "في حاجة اتكسرت", again: "جرب تاني", home: "ارجع للمحل", dir: "rtl" },
};

const error = new Error("the order in this browser is not readable");
const log = vi.spyOn(console, "error").mockImplementation(() => {});
const retry = vi.fn();

/** The page brings its own <html>, so it is the whole document. Nothing of the shop is around it. */
function open(address: string) {
  window.history.replaceState(null, "", address);
  render(<GlobalError error={error} retry={retry} />, { container: document as unknown as HTMLElement });
}

beforeEach(() => { log.mockClear(); retry.mockClear(); });

describe.each(["en", "ar"] as const)("a layout that broke (%s)", (lang) => {
  beforeEach(() => open(`/${lang}/products`));

  it("takes the language from the address", () => {
    expect(document.documentElement).toHaveAttribute("lang", lang);
    expect(document.documentElement).toHaveAttribute("dir", WORDS[lang].dir);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(WORDS[lang].title);
  });

  it("tries again when the visitor asks", () => {
    fireEvent.click(screen.getByRole("button", { name: WORDS[lang].again }));
    expect(retry).toHaveBeenCalledOnce();
  });

  it("goes home in the same language", () => {
    expect(screen.getByRole("link", { name: WORDS[lang].home })).toHaveAttribute("href", `/${lang}`);
  });
});

it("is in English for an address without a language", () => {
  open("/admin/products");
  expect(document.documentElement).toHaveAttribute("lang", "en");
  expect(screen.getByRole("link")).toHaveAttribute("href", "/en");
});

it("logs the error, but does not show it to the visitor", () => {
  open("/en");
  expect(log).toHaveBeenCalledWith(error);
  expect(document.body.textContent).not.toContain("not readable");
});
