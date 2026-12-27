import { beforeEach, describe, expect, it, vi } from "vitest";
import { ApiError, apiSend } from "@/lib/api/client";
import { submitContactForm } from "./contact-actions";

vi.mock("next/headers", () => ({ headers: vi.fn(async () => new Headers()), cookies: vi.fn() }));
vi.mock("next/cache", () => ({ revalidatePath: vi.fn() }));
vi.mock("@/lib/api/client", async (original) => ({ ...(await original<typeof import("@/lib/api/client")>()), apiSend: vi.fn() }));

const send = vi.mocked(apiSend);
const LETTER = { fullName: " Mona Ali ", email: " mona@mail.com ", phone: "", message: " Where is the bread? " };

function answers(part: Partial<Record<keyof typeof LETTER, string>> = {}) {
  const data = new FormData();
  for (const [name, value] of Object.entries({ ...LETTER, ...part })) data.set(name, value);
  return data;
}
/** What the API got. */
const sent = () => send.mock.calls[0][2]!.body as Record<string, string | null>;

beforeEach(() => { send.mockReset(); });

describe("submitContactForm", () => {
  it("sends the message to the shop, without the spaces around it", async () => {
    expect((await submitContactForm(answers())).success).toBe(true);
    expect(send).toHaveBeenCalledExactlyOnceWith("POST", "/api/v{version}/contact", expect.anything());
    expect(sent()).toEqual({ fullName: "Mona Ali", email: "mona@mail.com", company: null, phone: null, message: "Where is the bread?" });
  });

  it("writes a phone number in Latin digits", async () => {
    await submitContactForm(answers({ phone: "٠١٠ ١٢٣٤" }));
    expect(sent().phone).toBe("010 1234");
  });

  it("takes as much as the API takes", async () => {
    const most = { fullName: "a".repeat(100), email: `${"a".repeat(245)}@mail.com`, phone: "1".repeat(30), message: "a".repeat(2000) };
    expect((await submitContactForm(answers(most))).success).toBe(true);
    expect(sent()).toEqual({ ...most, company: null });
  });

  it("counts a new line as one letter, as the visitor does. A browser sends it as two", async () => {
    expect((await submitContactForm(answers({ message: "a\r\n".repeat(999) + "bb" }))).success).toBe(true);
    expect(sent().message).toBe("a\n".repeat(999) + "bb");
  });

  it.each([
    { fullName: " " }, { fullName: "a".repeat(101) }, { email: "mona" }, { email: `${"a".repeat(246)}@mail.com` },
    { phone: "1".repeat(31) }, { message: "\n " }, { message: "a".repeat(2001) },
  ])("does not send what the API refuses", async (part) => {
    expect(await submitContactForm(answers(part))).toMatchObject({ success: false, status: 400 });
    expect(send).not.toHaveBeenCalled();
  });

  it("does not send a form without answers", async () => {
    expect(await submitContactForm(new FormData())).toMatchObject({ success: false, status: 400 });
    expect(send).not.toHaveBeenCalled();
  });

  it.each([[429, 429], [500, 0]])("tells what the API answered: %s", async (status, seen) => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    send.mockRejectedValue(new ApiError(status, "no"));
    expect(await submitContactForm(answers())).toMatchObject({ success: false, status: seen });
  });
});
