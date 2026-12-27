import { NextRequest } from "next/server";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ACCESS_COOKIE, REFRESH_COOKIE } from "@/lib/session/cookies";
import { refreshSession } from "@/lib/session/refresh";
import { proxy } from "./proxy";

vi.mock("@/lib/session/refresh", () => ({ refreshSession: vi.fn() }));

const HOST = "http://localhost:3000";
const visit = (path: string, headers: Record<string, string> = {}) => proxy(new NextRequest(HOST + path, { headers }));
const goesTo = (response: Response) => response.headers.get("location")?.replace(HOST, "") ?? null;
/** What the page sees: Next.js sends changed request headers on in these. */
const cookieForThePage = (response: Response) => response.headers.get("x-middleware-request-cookie") ?? "";

beforeEach(() => vi.mocked(refreshSession).mockReset());

describe("the language in the address", () => {
  it("sends the front door to the language of the browser", async () => {
    expect(goesTo(await visit("/", { "accept-language": "ar-EG,ar;q=0.9,en;q=0.5" }))).toBe("/ar");
    expect(goesTo(await visit("/", { "accept-language": "en-GB" }))).toBe("/en");
  });

  it("uses English for a language that we do not have", async () => {
    expect(goesTo(await visit("/", { "accept-language": "de" }))).toBe("/en");
  });

  it("remembers a choice that is not the language of the browser", async () => {
    expect(goesTo(await visit("/", { "accept-language": "en", cookie: "og_lang=ar" }))).toBe("/ar");
  });

  it("keeps what follows the question mark", async () => {
    expect(goesTo(await visit("/?makers=Street", { "accept-language": "en" }))).toBe("/en?makers=Street");
  });

  it("sends the old addresses of the products to the new ones", async () => {
    expect(goesTo(await visit("/products?search=honey&category=Meat", { "accept-language": "ar" }))).toBe("/ar/products?search=honey&category=Meat");
    expect(goesTo(await visit("/products/oranges", { "accept-language": "en" }))).toBe("/en/products/oranges");
  });

  it("leaves an address with a language alone", async () => {
    for (const path of ["/en", "/ar", "/ar/anything"]) expect(goesTo(await visit(path)), path).toBeNull();
  });

  it("sends an unknown address to the new not-found page, in a language", async () => {
    expect(goesTo(await visit("/no-such-page", { "accept-language": "ar" }))).toBe("/ar/no-such-page");
  });
});

describe("the links in our mails, which have no language", () => {
  it.each(["/verify-email?userId=u-1&token=t%2B1", "/reset-password?email=a%40b.c&token=t"])("%s keeps its whole question", async (path) => {
    expect(goesTo(await visit(path, { "accept-language": "ar" }))).toBe(`/ar${path}`);
  });
});

describe("the pages from before the new design", () => {
  it.each(["/blog", "/blog/one", "/contact", "/makers"])("%s has a language now", async (path) => {
    expect(goesTo(await visit(path, { "accept-language": "ar" }))).toBe(`/ar${path}`);
  });

  // The shop answers 404 to these, in a language
  it.each(["/service", "/service/details", "/designs", "/designs/1", "/designs/home", "/thankyou", "/profile"])("%s is gone, and does not ask for a sign-in", async (path) => {
    expect(goesTo(await visit(path, { "accept-language": "ar" }))).toBe(`/ar${path}`);
  });
});

describe("addresses that have no language", () => {
  it.each(["/admin", "/admin/orders/o-1"])("%s stays where it is", async (path) => {
    expect(goesTo(await visit(path, { "accept-language": "ar", cookie: `${ACCESS_COOKIE}=good` }))).toBeNull();
  });

  it.each(["/api/categories", "/robots.txt", "/sitemap.xml", "/_next/something"])("%s is not a page", async (path) => {
    expect(goesTo(await visit(path, { "accept-language": "ar" }))).toBeNull();
  });
});

describe("an address that was cut or typed wrong", () => {
  it.each([
    ["/%", "/%25"],
    ["/ar/%D8", "/ar/%25D8"],
    ["/en/50%?makers=Street", "/en/50%25?makers=Street"],
    ["/products/%E0%A4%A", "/products/%25E0%25A4%25A"],
  ])("%s goes to %s, which Next.js can read", async (path, readable) => {
    expect(goesTo(await visit(path))).toBe(readable);
    expect(goesTo(await visit(readable))).not.toBe(readable);
  });

  it.each(["//evil.example/%", "/en//evil.example/%", "//evil", "/en//evil", "/EN//evil", "/%5Cevil", "/%2F%2Fevil"])("%s never leaves the shop", async (path) => {
    const next = goesTo(await visit(path));
    if (next) expect(next).toMatch(/^\/[^/\\]/);
    expect(new URL((await visit(path)).headers.get("location") ?? HOST).origin).toBe(HOST);
  });
});

describe("signing in", () => {
  it("asks a visitor who is not signed in, and remembers where they were going", async () => {
    expect(goesTo(await visit("/account/orders?page=2"))).toBe("/login?callbackUrl=%2Faccount%2Forders%3Fpage%3D2");
  });

  it("asks before the checkout and the page after it, in both languages", async () => {
    expect(goesTo(await visit("/ar/checkout"))).toBe("/ar/login?callbackUrl=%2Far%2Fcheckout");
    expect(goesTo(await visit("/en/thanks/o-1"))).toBe("/en/login?callbackUrl=%2Fen%2Fthanks%2Fo-1");
    expect(goesTo(await visit("/checkout"))).toBe("/login?callbackUrl=%2Fcheckout");
    expect(goesTo(await visit("/ar/basket"))).toBeNull();
  });

  it("gives the old address of the checkout a language after signing in", async () => {
    expect(goesTo(await visit("/checkout", { cookie: `${ACCESS_COOKIE}=good`, "accept-language": "ar" }))).toBe("/ar/checkout");
  });

  it("lets a signed-in visitor through", async () => {
    expect(goesTo(await visit("/ar/account", { cookie: `${ACCESS_COOKIE}=good` }))).toBeNull();
    expect(goesTo(await visit("/account", { cookie: `${ACCESS_COOKIE}=good`, "accept-language": "ar" }))).toBe("/ar/account");
  });

  it.each(["/ar", "/admin"])("gives a renewed session to the page and to the browser (%s)", async (path) => {
    vi.mocked(refreshSession).mockResolvedValue({
      status: "refreshed",
      tokens: { accessToken: "new-access", refreshToken: "new-refresh", accessTokenExpiresAt: new Date(Date.now() + 60_000).toISOString(), refreshTokenExpiresAt: new Date(Date.now() + 600_000).toISOString() },
    } as Awaited<ReturnType<typeof refreshSession>>);
    const response = await visit(path, { cookie: `${REFRESH_COOKIE}=old-refresh` });
    expect(cookieForThePage(response)).toContain("new-access");
    expect(response.headers.get("set-cookie")).toContain("new-access");
  });

  it("forgets a session that the API refuses", async () => {
    vi.mocked(refreshSession).mockResolvedValue({ status: "rejected" } as Awaited<ReturnType<typeof refreshSession>>);
    const response = await visit("/ar", { cookie: `${REFRESH_COOKIE}=old-refresh` });
    expect(cookieForThePage(response)).not.toContain("old-refresh");
    expect(response.headers.get("set-cookie")).toMatch(new RegExp(`${REFRESH_COOKIE}=;`));
  });
});
