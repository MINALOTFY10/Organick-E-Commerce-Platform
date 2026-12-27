/**
 * Runs before every page request.
 *
 * 1. Renews an expired access token. This must happen here because pages cannot
 *    write cookies while they render.
 * 2. Sends signed-out visitors away from private pages. This is a convenience:
 *    the pages, actions and the API check permissions themselves.
 * 3. Gives every page of the new shop a language in its address: /en or /ar.
 */

import createMiddleware from "next-intl/middleware";
import { NextResponse, type NextRequest } from "next/server";
import { routing } from "@/i18n/routing";
import { clientHeaders } from "@/lib/session/client-headers";
import { ACCESS_COOKIE, REFRESH_COOKIE, sessionCookies } from "@/lib/session/cookies";
import { refreshSession, type RefreshOutcome } from "@/lib/session/refresh";

const PRIVATE_PAGES = ["/account", "/admin", "/checkout", "/profile", "/thanks"];

/** Pages from before the new design. They are in English only and have no language in their address. */
const OLD_PAGES = [
  "/about", "/account", "/admin", "/blog", "/contact", "/designs", "/forgot-password", "/login", "/profile",
  "/register", "/reset-password", "/service", "/thankyou", "/unauthorized", "/verify-email",
];

const isUnder = (pathname: string, pages: string[]) => pages.some((page) => pathname === page || pathname.startsWith(`${page}/`));

/** The same address without its language: /ar/checkout and /checkout are the same page. */
const withoutLanguage = (pathname: string) => pathname.replace(new RegExp(`^/(${routing.locales.join("|")})(?=/|$)`), "") || "/";

/** The pages of the new shop. `/robots.txt` and other files have a dot, and `/api` and `/_next` are not pages. */
const hasLanguage = (pathname: string) => !isUnder(pathname, ["/api", "/_next", ...OLD_PAGES]) && !pathname.includes(".");

/** An Arabic address that was cut in the middle of a letter, such as /ar/%D8, cannot be read. */
const isReadable = (pathname: string) => {
  try {
    decodeURIComponent(pathname);
    return true;
  } catch {
    return false;
  }
};

/** Adds the language to an address without one, and tells the page which language it is. */
const handleLanguage = createMiddleware(routing);

export async function proxy(request: NextRequest) {
  // Next.js answers "500 server error" to it. With its percent signs as normal text the visitor gets the not-found page.
  // Two slashes at the start would send the visitor to another site
  if (!isReadable(request.nextUrl.pathname)) {
    const readable = request.nextUrl.clone();
    readable.pathname = readable.pathname.replaceAll("%", "%25").replace(/^\/+/, "/");
    return NextResponse.redirect(readable);
  }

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
  if (isUnder(withoutLanguage(pathname), PRIVATE_PAGES) && !request.cookies.has(ACCESS_COOKIE)) {
    const login = new URL("/login", request.url);
    login.searchParams.set("callbackUrl", pathname + search);
    response = NextResponse.redirect(login);
  } else if (hasLanguage(pathname)) {
    response = handleLanguage(request);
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
