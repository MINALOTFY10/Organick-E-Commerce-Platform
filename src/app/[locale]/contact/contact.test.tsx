import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { submitContactForm } from "@/actions/contact-actions";
import type { Lang } from "@/lib/shop/lang";
import type { ActionResult } from "@/types/action-result";
import { inShop } from "@/test/in-shop";
import { Contact } from "./_page/contact";

vi.mock("next/navigation", async (original) => ({ ...(await original<typeof import("next/navigation")>()), usePathname: () => "/en/contact" }));
vi.mock("@/actions/contact-actions", () => ({ submitContactForm: vi.fn() }));

const submit = vi.mocked(submitContactForm);
const show = (lang: Lang = "en", props: React.ComponentProps<typeof Contact> = {}, shop = {}) => render(inShop(lang, <Contact {...props} />, { shop }));
const field = (label: RegExp) => screen.getByLabelText<HTMLInputElement>(label);
const write = (label: RegExp, value: string) => fireEvent.change(field(label), { target: { value } });
const press = (name: RegExp) => fireEvent.click(screen.getByRole("button", { name }));
const fillIn = () => { write(/^Your name/, "Mona Ali"); write(/^Email/, "mona@mail.com"); write(/^Your message/, "Is the bread warm?"); };

beforeEach(() => { submit.mockReset().mockResolvedValue({ success: true, message: "" }); });
afterEach(cleanup);

describe("writing to the shop", () => {
  it("marks what is missing, and sends nothing. The phone may stay empty", () => {
    show();
    press(/^Send it/);
    expect(screen.getByText("Write your name")).toBeTruthy();
    expect(screen.getByText(/^Write your email/)).toBeTruthy();
    expect(screen.getByText("Write your message")).toBeTruthy();
    expect(field(/^Phone/)).not.toHaveAttribute("aria-invalid");
    expect(field(/^Your name/)).toHaveFocus();
    expect(submit).not.toHaveBeenCalled();
  });

  it("says beside the field that a message is too long, keeps all of it, and takes it when it is shorter", async () => {
    show();
    fillIn();
    write(/^Your message/, "a".repeat(2104));
    expect(screen.getByText("Too long: 2,104 of 2,000 letters")).toBeTruthy();
    press(/^Send it/);
    expect(field(/^Your message/)).toHaveFocus();
    expect(field(/^Your message/).value).toHaveLength(2104);
    expect(submit).not.toHaveBeenCalled();
    write(/^Your message/, "a".repeat(2000));
    expect(screen.queryByText(/^Too long/)).toBeNull();
    press(/^Send it/);
    await waitFor(() => expect(submit).toHaveBeenCalledOnce());
  });

  it("says it in Arabic too", () => {
    show("ar");
    write(/^اسمك/, "م".repeat(101));
    expect(screen.getByText("طويل شوية: ١٠١ حرف من ١٠٠")).toBeTruthy();
    press(/^ابعتها/);
    expect(screen.getByText("اكتب رسالتك")).toBeTruthy();
  });

  it("sends one message for two presses, and then says that we have it", async () => {
    let answer: (result: ActionResult) => void = () => {};
    submit.mockReturnValue(new Promise((resolve) => { answer = resolve; }));
    show();
    fillIn();
    press(/^Send it/);
    press(/^Send it/);
    await act(async () => answer({ success: true, message: "" }));
    expect(submit).toHaveBeenCalledOnce();
    expect(Object.fromEntries(submit.mock.calls[0][0])).toEqual({ fullName: "Mona Ali", email: "mona@mail.com", phone: "", message: "Is the bread warm?" });
    const news = screen.getByRole("status");
    expect(news.textContent).toContain("We have it");
    // The button that had the focus is gone, so the focus goes to the news
    expect(document.activeElement!.contains(news)).toBe(true);
    expect(screen.queryByRole("button", { name: /^Send it/ })).toBeNull();
    expect(screen.getByText("Is the bread warm?")).toBeTruthy();
  });

  it("asks nobody for their name twice", async () => {
    show();
    fillIn();
    press(/^Send it/);
    fireEvent.click(await screen.findByRole("button", { name: "Write another one" }));
    expect(field(/^Your name/).value).toBe("Mona Ali");
    expect(field(/^Email/).value).toBe("mona@mail.com");
    expect(field(/^Your message/).value).toBe("");
    expect(field(/^Your message/)).toHaveFocus();
  });

  it.each([[0, "The shop does not answer"], [400, "We cannot take this"], [429, "That was a lot of messages"]])("keeps what was written after a %s, and says why", async (status, words) => {
    submit.mockResolvedValue({ success: false, message: "", status });
    show();
    fillIn();
    press(/^Send it/);
    expect((await screen.findByRole("alert")).textContent).toContain(words);
    expect(field(/^Your message/).value).toBe("Is the bread warm?");
    expect(field(/^Your name/).value).toBe("Mona Ali");
  });

  it("knows a customer who is signed in", () => {
    show("en", { name: "Mona Ali", email: "mona@mail.com" });
    expect(field(/^Your name/).value).toBe("Mona Ali");
    expect(field(/^Email/).value).toBe("mona@mail.com");
  });
});

describe("the answers that save a message", () => {
  it.each(["en", "ar"] as const)("are from the shop: the hours, the fee, the smallest order and the minutes (%s)", (lang) => {
    show(lang, {}, { fee: 31, minimum: 77, hours: { opens: "10:00", closes: "23:00" }, areas: [{ id: "maadi", name: { en: "Maadi", ar: "المعادي" }, minutes: 43 }] });
    const text = document.querySelector("dl")!.textContent!, digits = (value: number) => value.toLocaleString(lang === "ar" ? "ar-EG" : "en-EG");
    for (const part of [lang === "ar" ? "مفتوح من ١٠ الصبح" : "Open 10 AM", digits(31), digits(77), digits(43), lang === "ar" ? "المعادي" : "Maadi"]) expect(text).toContain(part);
  });

  it("send a customer to the orders", () => {
    show("ar");
    expect(screen.getAllByRole("link", { name: "طلباتي" })[0].getAttribute("href")).toBe("/ar/account");
  });
});
