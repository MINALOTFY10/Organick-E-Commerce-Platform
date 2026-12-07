/**
 * Runs before every page request.
 *
 * 1. Renews an expired access token. This must happen here because pages cannot
 *    write cookies while they render.
 * 2. Sends signed-out visitors away from private pages. This is a convenience:
 *    the pages, actions and the API check permissions themselves.
 */

import { NextResponse, type NextRequest } from "next/server";
import { clientHeaders } from "@/lib/session/client-headers";
import { ACCESS_COOKIE, REFRESH_COOKIE, sessionCookies } from "@/lib/session/cookies";
import { refreshSession, type RefreshOutcome } from "@/lib/session/refresh";

const PRIVATE_PREFIXES = ["/account", "/admin", "/checkout", "/profile"];

function isPrivate(pathname: string): boolean {
  return PRIVATE_PREFIXES.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`));
}

export async function proxy(request: NextRequest) {
  const refreshToken = request.cookies.get(REFRESH_COOKIE)?.value;

  let outcome: RefreshOutcome | null = null;
  if (!request.cookies.has(ACCESS_COOKIE) && refreshToken) {
    outcome = await refreshSession(refreshToken, clientHeaders(request.headers));

    // Change the incoming request too, so this render already sees the new session.
    if (outcome.status === "refreshed") {
      for (const { name, value } of sessionCookies(outcome.tokens)) request.cookies.set(name, value);
    } else if (outcome.status === "rejected") {
      request.cookies.delete(REFRESH_COOKIE);
    }
  }

  const { pathname, search } = request.nextUrl;
  let response: NextResponse;
  if (isPrivate(pathname) && !request.cookies.has(ACCESS_COOKIE)) {
    const login = new URL("/login", request.url);
    login.searchParams.set("callbackUrl", pathname + search);
    response = NextResponse.redirect(login);
  } else {
    response = NextResponse.next({ request: { headers: request.headers } });
  }

  if (outcome?.status === "refreshed") {
    for (const cookie of sessionCookies(outcome.tokens)) response.cookies.set(cookie);
  } else if (outcome?.status === "rejected") {
    response.cookies.delete(REFRESH_COOKIE);
  }

  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|.*\\.(?:png|jpg|jpeg|gif|webp|svg|ico)$).*)"],
};
