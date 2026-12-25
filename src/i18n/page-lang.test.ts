import { describe, expect, it, vi } from "vitest";
import { pageLang } from "./page-lang";

const setRequestLocale = vi.hoisted(() => vi.fn());
vi.mock("next-intl/server", () => ({ setRequestLocale }));

const ask = (locale: string) => pageLang(Promise.resolve({ locale }));

describe("the language of a page", () => {
  it.each(["en", "ar"])("is the first part of the address: %s", async (lang) => {
    expect(await ask(lang)).toBe(lang);
    expect(setRequestLocale).toHaveBeenLastCalledWith(lang);
  });

  it.each(["products", "foo.txt", "EN", ""])("shows the not-found page when there is no language: %j", async (word) => {
    await expect(ask(word)).rejects.toMatchObject({ digest: expect.stringContaining("404") });
  });
});
