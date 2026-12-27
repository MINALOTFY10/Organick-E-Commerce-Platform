import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import * as actions from "@/actions/auth-actions";
import type { BasketServer } from "@/components/shop/basket";
import { inShop } from "@/test/in-shop";
import { Login } from "./login/login";
import { Register } from "./register/register";
import { ResetPassword } from "./reset-password/reset-password";
import { Confirm, Inbox } from "./verify-email/verify-email";

const router = vi.hoisted(() => ({ push: vi.fn(), replace: vi.fn() }));
vi.mock("next/navigation", async (original) => ({ ...(await original<typeof import("next/navigation")>()), useRouter: () => router, usePathname: () => "/en/login" }));
vi.mock("@/actions/auth-actions", () => ({ signInAction: vi.fn(), signUpAction: vi.fn(), confirmEmailAction: vi.fn(), resendConfirmationAction: vi.fn(), forgotPasswordAction: vi.fn(), resetPasswordAction: vi.fn() }));

const { signInAction, signUpAction, confirmEmailAction, resendConfirmationAction, resetPasswordAction } = vi.mocked(actions);
const no = (status: number) => ({ success: false, message: "", status });
const yes = { success: true, message: "" };
const read = vi.fn<BasketServer["read"]>(async () => []);

const show = (page: React.ReactNode, lang: "en" | "ar" = "en") => render(inShop(lang, page, { server: { read, put: vi.fn() } }));
const write = (label: RegExp, value: string) => fireEvent.change(screen.getByLabelText(label), { target: { value } });
const press = (name: string) => fireEvent.click(screen.getByRole("button", { name }));
/** A link of the page. In a test the address has its language too. */
const wayTo = (name: string) => screen.getByRole("link", { name }).getAttribute("href");

beforeEach(() => vi.clearAllMocks());
afterEach(cleanup);

describe("signing in", () => {
  const fillIn = () => { write(/^Email/, " mona@mail.com "); write(/^Password/, "Aa123456"); };

  it("marks what is missing and asks nobody", () => {
    show(<Login />);
    press("Sign in");
    expect(screen.getByText(/^Write your email/)).toBeTruthy();
    expect(screen.getByText("Write your password")).toBeTruthy();
    expect(signInAction).not.toHaveBeenCalled();
  });

  it("goes back to the page that asked, with the basket", async () => {
    signInAction.mockResolvedValue({ ...yes, redirectTo: "/ar/checkout" });
    show(<Login back="/ar/checkout" />);
    const before = read.mock.calls.length;
    fillIn();
    press("Sign in");
    await waitFor(() => expect(router.replace).toHaveBeenCalledWith("/ar/checkout"));
    expect(signInAction).toHaveBeenCalledWith("mona@mail.com", "Aa123456", "/ar/checkout", "/en");
    expect(read.mock.calls.length).toBeGreaterThan(before);
  });

  it.each([[401, "That is not right"], [429, "That was a lot of tries"], [0, "The shop does not answer"], [503, "The shop does not answer"]])("says what is wrong after a %s", async (status, words) => {
    signInAction.mockResolvedValue(no(status));
    show(<Login />);
    fillIn();
    press("Sign in");
    expect(await screen.findByText(words)).toBeTruthy();
    expect(router.replace).not.toHaveBeenCalled();
  });

  it("helps with an email that is not confirmed yet", async () => {
    signInAction.mockResolvedValue({ ...no(403), redirectTo: "/verify-email?email=mona%40mail.com" });
    show(<Login />);
    fillIn();
    press("Sign in");
    await waitFor(() => expect(router.push).toHaveBeenCalledWith("/en/verify-email?email=mona%40mail.com"));
  });

  it("does not forget the way back on the way to a new account", () => {
    show(<Login back="/en/checkout" />);
    expect(wayTo("I am new here")).toBe("/en/register?callbackUrl=%2Fen%2Fcheckout");
  });
});

describe("a new account", () => {
  it("asks for a password that the shop takes, and then sends the visitor to their mail", async () => {
    signUpAction.mockResolvedValue(yes);
    show(<Register />);
    write(/^Your name/, "Mona Ali");
    write(/^Email/, "mona@mail.com");
    write(/^Password/, "short");
    press("Make my account");
    expect(signUpAction).not.toHaveBeenCalled();
    expect(document.activeElement).toBe(screen.getByLabelText(/^Password/));
    write(/^Password/, "Aa123456");
    press("Make my account");
    await waitFor(() => expect(router.push).toHaveBeenCalledWith("/en/verify-email?email=mona%40mail.com"));
    expect(signUpAction).toHaveBeenCalledWith("Mona Ali", "mona@mail.com", "Aa123456");
  });

  it("sends the link again", async () => {
    resendConfirmationAction.mockResolvedValue(yes);
    show(<Inbox email="mona@mail.com" />);
    press("Send it again");
    expect(await screen.findByText("It is on its way")).toBeTruthy();
    expect(resendConfirmationAction).toHaveBeenCalledWith("mona@mail.com");
  });

  it("confirms the email only after a press", async () => {
    confirmEmailAction.mockResolvedValue(yes);
    show(<Confirm userId="u-1" token="t" />);
    expect(confirmEmailAction).not.toHaveBeenCalled();
    press("This is my email");
    expect(await screen.findByText("Your account is ready")).toBeTruthy();
    expect(wayTo("Sign in")).toBe("/en/login");
  });

  it("offers a new link when this one is too old", async () => {
    confirmEmailAction.mockResolvedValue(no(400));
    show(<Confirm userId="u-1" token="t" />);
    press("This is my email");
    expect(await screen.findByText("This link does not work any more")).toBeTruthy();
    expect(wayTo("Get a new link")).toBe("/en/verify-email");
  });
});

describe("a new password", () => {
  it("saves it", async () => {
    resetPasswordAction.mockResolvedValue(yes);
    show(<ResetPassword email="mona@mail.com" token="t" />);
    write(/^New password/, "Aa123456");
    press("Save it");
    expect(await screen.findByText("Your new password works")).toBeTruthy();
    expect(resetPasswordAction).toHaveBeenCalledWith("mona@mail.com", "t", "Aa123456");
  });

  it("does not ask for a password when the link is not whole", () => {
    show(<ResetPassword email="mona@mail.com" />, "ar");
    expect(screen.queryByLabelText(/الباسورد/)).toBeNull();
    expect(wayTo("هات لينك جديد")).toBe("/ar/forgot-password");
  });
});
