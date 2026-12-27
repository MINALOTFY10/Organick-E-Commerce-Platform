import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";
import { apiSend } from "@/lib/api/client";
import type { components } from "@/lib/api/schema";
import { ACCESS_COOKIE } from "@/lib/session/cookies";
import type { Session } from "@/lib/session/types";

/**
 * Who is signed in, or null.
 *
 * The API is asked every time (once per request) instead of reading the token
 * here: only the API can check the signature, so a made-up cookie gets nothing.
 */
export const getServerSession = cache(async (): Promise<Session | null> => {
  const accessToken = (await cookies()).get(ACCESS_COOKIE)?.value;
  if (!accessToken) return null;

  try {
    const user = await apiSend<components["schemas"]["UserDto"]>("GET", "/api/v{version}/auth/me", {
      accessToken,
    });
    return {
      user: {
        id: user.id,
        email: user.email,
        name: user.fullName,
        role: user.roles.includes("Admin") ? "ADMIN" : "CUSTOMER",
      },
    };
  } catch (error) {
    console.error("Error getting session:", (error as Error).message);
    return null;
  }
});

/** Require a signed-in visitor, or send them to the sign-in page. After that they come back to `page`, such as /ar/checkout. */
export async function requireAuth(page?: string): Promise<Session> {
  const session = await getServerSession();
  if (!session) redirect(page ? `/${page.split("/")[1]}/login?callbackUrl=${encodeURIComponent(page)}` : "/login");
  return session;
}

/** Require an administrator. */
export async function requireAdmin(): Promise<Session> {
  const session = await requireAuth();
  if (session.user.role !== "ADMIN") redirect("/unauthorized");
  return session;
}

export async function getUserId(): Promise<string | null> {
  return (await getServerSession())?.user.id ?? null;
}
