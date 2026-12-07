/**
 * The two session cookies. Both are httpOnly: browser JavaScript never sees a
 * token. Only this Next.js server reads them and talks to the API for the visitor.
 */

import type { components } from "@/lib/api/schema";

export type AuthTokens = components["schemas"]["AuthTokensDto"];

export const ACCESS_COOKIE = "og_access";
export const REFRESH_COOKIE = "og_refresh";

// The access cookie expires a little before its token does, so a missing cookie
// is all that is needed to know it is time to refresh.
const EXPIRY_MARGIN_MS = 30_000;

function cookie(name: string, value: string, expires: Date) {
  return {
    name,
    value,
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax" as const,
    path: "/",
    expires,
  };
}

export function sessionCookies(tokens: AuthTokens) {
  return [
    cookie(ACCESS_COOKIE, tokens.accessToken, new Date(Date.parse(tokens.accessTokenExpiresAt) - EXPIRY_MARGIN_MS)),
    cookie(REFRESH_COOKIE, tokens.refreshToken, new Date(tokens.refreshTokenExpiresAt)),
  ];
}
