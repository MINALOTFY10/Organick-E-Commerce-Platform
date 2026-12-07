/**
 * Trades a refresh token for a new pair.
 *
 * A refresh token works only once: the API treats a second use as theft and ends
 * the whole session. One page load can send several requests with the same
 * cookie, so they must share a single call. The answer is kept for a few seconds
 * for requests that left the browser before it received the new cookies.
 */

import { ApiError, apiSend } from "@/lib/api/client";
import type { AuthTokens } from "./cookies";

export type RefreshOutcome =
  | { status: "refreshed"; tokens: AuthTokens }
  /** The session is over: the cookies should be removed. */
  | { status: "rejected" }
  /** The API could not answer: keep the cookies and try again later. */
  | { status: "unavailable" };

const KEEP_ANSWER_MS = 10_000;
const pending = new Map<string, Promise<RefreshOutcome>>();

async function requestRefresh(refreshToken: string, headers: Record<string, string>): Promise<RefreshOutcome> {
  try {
    const tokens = await apiSend<AuthTokens>("POST", "/api/v{version}/auth/refresh", {
      body: { refreshToken },
      headers,
    });
    return { status: "refreshed", tokens };
  } catch (error) {
    const rejected = error instanceof ApiError && (error.status === 401 || error.status === 400);
    return { status: rejected ? "rejected" : "unavailable" };
  }
}

export function refreshSession(
  refreshToken: string,
  headers: Record<string, string> = {},
): Promise<RefreshOutcome> {
  const running = pending.get(refreshToken);
  if (running) return running;

  const request = requestRefresh(refreshToken, headers).then((outcome) => {
    if (outcome.status === "unavailable") pending.delete(refreshToken);
    else setTimeout(() => pending.delete(refreshToken), KEEP_ANSWER_MS);
    return outcome;
  });

  pending.set(refreshToken, request);
  return request;
}
