"use server";

import { cookies, headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { speaks } from "@/i18n/speaks";
import { actionFailure } from "@/lib/api/action-failure";
import { ApiError, apiSend } from "@/lib/api/client";
import { mergeGuestCart } from "@/lib/cart/cart";
import { clientHeaders } from "@/lib/session/client-headers";
import { ACCESS_COOKIE, REFRESH_COOKIE, sessionCookies, type AuthTokens } from "@/lib/session/cookies";
import { safeRedirectPath } from "@/lib/session/redirect";
import type { ActionResult } from "@/types/action-result";

type AuthPath = Parameters<typeof apiSend>[1];

export type AuthResult = ActionResult & {
  /** Where to go next after a successful sign-in, or to finish confirming the email. */
  redirectTo?: string;
};

async function post<T = void>(path: AuthPath, body: unknown, accessToken?: string): Promise<T> {
  return apiSend<T>("POST", path, { body, accessToken, headers: { ...clientHeaders(await headers()), ...(await speaks()) } });
}

async function run(request: () => Promise<unknown>, message: string): Promise<ActionResult> {
  try {
    await request();
    return { success: true, message };
  } catch (error) {
    return actionFailure(error);
  }
}

async function startSession(tokens: AuthTokens) {
  const store = await cookies();
  for (const cookie of sessionCookies(tokens)) store.set(cookie);
  revalidatePath("/", "layout");
}

/** `home` is where a customer goes who was not on the way to a page. */
export async function signInAction(email: string, password: string, callbackUrl?: string, home = "/"): Promise<AuthResult> {
  try {
    const tokens = await post<AuthTokens>("/api/v{version}/auth/login", { email, password });
    await startSession(tokens);
    // A cart that cannot be merged stays in the browser; it must not block the sign-in.
    await mergeGuestCart(tokens.accessToken).catch((error: Error) =>
      console.error("Cart merge failed:", error.message),
    );
    const start = tokens.user.roles.includes("Admin") ? "/admin" : home;
    return { success: true, message: "Signed in.", redirectTo: safeRedirectPath(callbackUrl) ?? start };
  } catch (error) {
    if (error instanceof ApiError && error.code === "email_not_confirmed") {
      return { success: false, message: error.message, redirectTo: `/verify-email?email=${encodeURIComponent(email)}` };
    }
    return actionFailure(error);
  }
}

/** `to` is the page after it. */
export async function signOutAction(to?: string): Promise<void> {
  const store = await cookies();
  const refreshToken = store.get(REFRESH_COOKIE)?.value;

  if (refreshToken) {
    // Signing out must work even when the API does not answer.
    await post("/api/v{version}/auth/logout", { refreshToken }).catch((error: Error) =>
      console.error("Logout request failed:", error.message),
    );
  }

  store.delete(ACCESS_COOKIE);
  store.delete(REFRESH_COOKIE);
  revalidatePath("/", "layout");
  // Else the browser would draw the page of the account again, and that one asks for a sign-in
  if (to) redirect(safeRedirectPath(to) ?? "/");
}

export async function signUpAction(fullName: string, email: string, password: string) {
  return run(
    () => post("/api/v{version}/auth/register", { fullName, email, password }),
    "Check your email to confirm your account.",
  );
}

export async function confirmEmailAction(userId: string, token: string) {
  return run(() => post("/api/v{version}/auth/confirm-email", { userId, token }), "Email confirmed.");
}

export async function resendConfirmationAction(email: string) {
  return run(
    () => post("/api/v{version}/auth/resend-confirmation", { email }),
    "If that account needs confirming, a new link is on its way.",
  );
}

export async function forgotPasswordAction(email: string) {
  return run(() => post("/api/v{version}/auth/forgot-password", { email }), "Check your inbox.");
}

export async function resetPasswordAction(email: string, token: string, newPassword: string) {
  return run(
    () => post("/api/v{version}/auth/reset-password", { email, token, newPassword }),
    "Password updated.",
  );
}

export async function changePasswordAction(currentPassword: string, newPassword: string): Promise<ActionResult> {
  const accessToken = (await cookies()).get(ACCESS_COOKIE)?.value;
  if (!accessToken) return { success: false, message: "Please sign in again.", status: 401 };

  return run(async () => {
    // The API ends every other session and returns a new one for this browser.
    const tokens = await post<AuthTokens>(
      "/api/v{version}/auth/change-password",
      { currentPassword, newPassword },
      accessToken,
    );
    await startSession(tokens);
  }, "Password changed successfully.");
}
