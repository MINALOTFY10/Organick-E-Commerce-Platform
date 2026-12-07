/** API calls made for the signed-in visitor (server side only). */

import { cookies } from "next/headers";
import { ApiError, apiSend, type ApiSendOptions } from "@/lib/api/client";
import type { paths } from "@/lib/api/schema";
import { ACCESS_COOKIE } from "./cookies";

export async function getAccessToken(): Promise<string | undefined> {
  return (await cookies()).get(ACCESS_COOKIE)?.value;
}

export async function authedSend<T = void>(
  method: Parameters<typeof apiSend>[0],
  path: keyof paths,
  options: Omit<ApiSendOptions, "accessToken"> = {},
): Promise<T> {
  const accessToken = await getAccessToken();
  if (!accessToken) throw new ApiError(401, "Please sign in again.");
  return apiSend<T>(method, path, { ...options, accessToken });
}
