// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";
import { proxy } from "@/proxy";
import { clientHeaders } from "./client-headers";
import { refreshSession } from "./refresh";
import { safeRedirectPath } from "./redirect";

const fetchMock = vi.fn();

const tokens = {
  accessToken: "new-access",
  accessTokenExpiresAt: new Date(Date.now() + 15 * 60_000).toISOString(),
  refreshToken: "new-refresh",
  refreshTokenExpiresAt: new Date(Date.now() + 7 * 86_400_000).toISOString(),
  user: { id: "u1", email: "a@b.test", fullName: "A", roles: ["Customer"] },
};

const answer = (status: number, body: unknown = {}) => async () => new Response(JSON.stringify(body), { status });

const visit = (path: string, cookie?: string) =>
  new NextRequest(`http://localhost:3000${path}`, cookie ? { headers: { cookie } } : undefined);

beforeEach(() => vi.stubGlobal("fetch", fetchMock));

afterEach(() => {
  fetchMock.mockReset();
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

describe("refreshSession", () => {
  it("makes one API call for requests that carry the same refresh token", async () => {
    fetchMock.mockImplementation(answer(200, tokens));

    const outcomes = await Promise.all([refreshSession("shared"), refreshSession("shared")]);
    await refreshSession("shared");

    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(outcomes.map((o) => o.status)).toEqual(["refreshed", "refreshed"]);
  });

  it("tries again after the API could not answer", async () => {
    fetchMock.mockImplementationOnce(answer(503)).mockImplementationOnce(answer(200, tokens));

    expect((await refreshSession("flaky")).status).toBe("unavailable");
    expect((await refreshSession("flaky")).status).toBe("refreshed");
  });
});

describe("proxy", () => {
  it("sends a signed-out visitor from a private page to sign-in", async () => {
    const response = await proxy(visit("/account/orders?page=2"));

    const location = new URL(response.headers.get("location")!);
    expect(location.pathname).toBe("/login");
    expect(location.searchParams.get("callbackUrl")).toBe("/account/orders?page=2");
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("lets a public page through without calling the API", async () => {
    const response = await proxy(visit("/en/blog"));

    expect(response.headers.get("location")).toBeNull();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("renews an expired session and stores httpOnly cookies", async () => {
    fetchMock.mockImplementation(answer(200, tokens));

    const response = await proxy(visit("/en/account", "og_refresh=old-1"));

    expect(response.headers.get("location")).toBeNull();
    expect(response.cookies.get("og_access")).toMatchObject({ value: "new-access", httpOnly: true, sameSite: "lax" });
    expect(response.cookies.get("og_refresh")?.value).toBe("new-refresh");
    // The page being rendered must see the new token as well.
    expect(response.headers.get("x-middleware-request-cookie")).toContain("og_access=new-access");
  });

  it("drops a session the API rejects", async () => {
    fetchMock.mockImplementation(answer(401));

    const response = await proxy(visit("/account", "og_refresh=old-2"));

    expect(new URL(response.headers.get("location")!).pathname).toBe("/login");
    expect(response.cookies.get("og_refresh")?.value).toBe("");
  });

  it("keeps the session when the API is asleep", async () => {
    fetchMock.mockImplementation(answer(503));

    const response = await proxy(visit("/", "og_refresh=old-3"));

    expect(response.cookies.get("og_refresh")).toBeUndefined();
  });

  it("does not refresh while the access token is still there", async () => {
    await proxy(visit("/account", "og_access=a; og_refresh=r"));

    expect(fetchMock).not.toHaveBeenCalled();
  });
});

describe("safeRedirectPath", () => {
  it("accepts paths inside the site", () => {
    expect(safeRedirectPath("/account/orders?page=2")).toBe("/account/orders?page=2");
  });

  it.each(["https://evil.test", "//evil.test", "/\\evil.test", "/\t/evil.test", "account", "", undefined])(
    "rejects %j",
    (value) => expect(safeRedirectPath(value)).toBeNull(),
  );
});

describe("clientHeaders", () => {
  const incoming = new Headers({ "x-forwarded-for": "203.0.113.7, 10.0.0.1" });

  it("passes the visitor address with the shared key", () => {
    vi.stubEnv("BFF_SHARED_KEY", "k".repeat(32));

    expect(clientHeaders(incoming)).toEqual({ "X-Bff-Key": "k".repeat(32), "X-Client-Ip": "203.0.113.7" });
  });

  it("sends nothing when no key is configured", () => {
    vi.stubEnv("BFF_SHARED_KEY", "");

    expect(clientHeaders(incoming)).toEqual({});
  });
});
