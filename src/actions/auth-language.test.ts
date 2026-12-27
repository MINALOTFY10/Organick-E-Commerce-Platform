import { beforeEach, describe, expect, it, vi } from "vitest";
import { apiSend } from "@/lib/api/client";
import { forgotPasswordAction, resendConfirmationAction, signUpAction } from "./auth-actions";

const locale = vi.hoisted(() => ({ now: "ar" }));
vi.mock("next-intl/server", () => ({ getLocale: async () => locale.now }));
vi.mock("next/headers", () => ({ headers: async () => new Headers(), cookies: vi.fn() }));
vi.mock("@/lib/api/client", async (original) => ({ ...(await original<typeof import("@/lib/api/client")>()), apiSend: vi.fn() }));

beforeEach(() => vi.mocked(apiSend).mockReset());

/** The API writes the email in this language. */
describe("the language of the emails about an account", () => {
  it.each([
    ["register", () => signUpAction("Mona", "mona@mail.com", "Aa123456")],
    ["resend-confirmation", () => resendConfirmationAction("mona@mail.com")],
    ["forgot-password", () => forgotPasswordAction("mona@mail.com")],
  ])("is the one of the page: %s", async (path, send) => {
    for (locale.now of ["ar", "en"]) {
      await send();
      expect(apiSend).toHaveBeenLastCalledWith("POST", `/api/v{version}/auth/${path}`, expect.objectContaining({ headers: expect.objectContaining({ "Accept-Language": locale.now }) }));
    }
  });
});
