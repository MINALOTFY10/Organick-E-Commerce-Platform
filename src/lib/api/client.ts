/**
 * Typed GET client for the Organick ASP.NET API (server side only).
 *
 * Paths, query parameters and response types come from `schema.d.ts`, which is
 * generated from the API's OpenAPI document (`npm run api:types`).
 */

import type { paths } from "./schema";

type GetPath = {
  [P in keyof paths]: paths[P] extends { get: object } ? P : never;
}[keyof paths];

type Operation<P extends GetPath> = NonNullable<paths[P]["get"]>;

export type ApiResponse<P extends GetPath> =
  Operation<P> extends { responses: { 200: { content: { "application/json": infer T } } } }
    ? T
    : never;

type ApiQuery<P extends GetPath> =
  Operation<P> extends { parameters: { query?: infer Q } } ? Q : never;

export interface ApiGetOptions<P extends GetPath> {
  /** Values for `{name}` segments in the path. `{version}` is filled in automatically. */
  params?: Record<string, string>;
  query?: ApiQuery<P>;
  /** How long Next.js may reuse a cached response, in seconds. */
  revalidate?: number;
}

export class ApiError extends Error {
  constructor(
    readonly status: number,
    message: string,
    /** Machine-readable reason from the API, such as "email_not_confirmed". */
    readonly code?: string,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

const API_VERSION = "1";
const DEFAULT_REVALIDATE_SECONDS = 60;

// The API runs on a free instance that sleeps when idle and needs up to a minute
// to wake up, so one slow or failed first attempt is normal.
const ATTEMPT_TIMEOUT_MS = 30_000;
const MAX_ATTEMPTS = 2;
const WAKING_UP_STATUSES = new Set([502, 503, 504]);

function baseUrl(): string {
  const url = process.env.API_BASE_URL;
  if (url) return url.replace(/\/+$/, "");
  if (process.env.NODE_ENV === "production") {
    throw new Error("API_BASE_URL is not set.");
  }
  return "http://localhost:5000";
}

function buildUrl(path: string, params: Record<string, string>, query: object): string {
  const filledPath = path.replace(/\{(\w+)\}/g, (_, name: string) => {
    const value = name === "version" ? API_VERSION : params[name];
    if (value === undefined) throw new Error(`Missing path parameter "${name}".`);
    return encodeURIComponent(value);
  });

  const search = new URLSearchParams();
  for (const [key, value] of Object.entries(query)) {
    if (value !== undefined && value !== null && value !== "") {
      search.set(key, String(value));
    }
  }

  const queryString = search.toString();
  return `${baseUrl()}${filledPath}${queryString ? `?${queryString}` : ""}`;
}

async function fetchWithRetry(url: string, revalidate: number): Promise<Response> {
  for (let attempt = 1; ; attempt++) {
    const isLastAttempt = attempt === MAX_ATTEMPTS;
    try {
      const response = await fetch(url, {
        headers: { Accept: "application/json" },
        next: { revalidate },
        signal: AbortSignal.timeout(ATTEMPT_TIMEOUT_MS),
      });
      if (isLastAttempt || !WAKING_UP_STATUSES.has(response.status)) return response;
    } catch (error) {
      if (isLastAttempt) {
        throw new ApiError(0, `The API could not be reached: ${(error as Error).message}`);
      }
    }
  }
}

export async function apiGet<P extends GetPath>(
  path: P,
  options: ApiGetOptions<P> = {},
): Promise<ApiResponse<P>> {
  const { params = {}, query, revalidate = DEFAULT_REVALIDATE_SECONDS } = options;
  const url = buildUrl(path as string, params, (query ?? {}) as object);
  const response = await fetchWithRetry(url, revalidate);

  if (!response.ok) {
    throw new ApiError(response.status, `The API answered ${response.status} for ${String(path)}.`);
  }

  return (await response.json()) as ApiResponse<P>;
}

/** Same as `apiGet`, but a 404 becomes `null` so pages can call `notFound()`. */
export async function apiGetOrNull<P extends GetPath>(
  path: P,
  options: ApiGetOptions<P> = {},
): Promise<ApiResponse<P> | null> {
  try {
    return await apiGet(path, options);
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) return null;
    throw error;
  }
}

// ── Writes and per-user reads (never cached, never retried) ──────────────────

// Long enough to sit out a cold start, because a write is not safe to repeat.
const SEND_TIMEOUT_MS = 60_000;

export interface ApiSendOptions {
  /** Values for `{name}` segments in the path. */
  params?: Record<string, string>;
  query?: Record<string, string | number | undefined>;
  body?: unknown;
  accessToken?: string;
  /** Extra headers, such as the ones that identify the visitor. */
  headers?: Record<string, string>;
}

interface ProblemDetails {
  title?: string;
  detail?: string;
  code?: string;
  errors?: Record<string, string[]>;
}

async function toApiError(response: Response): Promise<ApiError> {
  const problem = (await response.json().catch(() => ({}))) as ProblemDetails;
  const validation = Object.values(problem.errors ?? {}).flat().join(" ");
  const message = validation || problem.detail || problem.title || `The API answered ${response.status}.`;
  return new ApiError(response.status, message, problem.code);
}

export async function apiSend<T = void>(
  method: "GET" | "POST" | "PUT" | "DELETE",
  path: keyof paths,
  { params = {}, query = {}, body, accessToken, headers }: ApiSendOptions = {},
): Promise<T> {
  let response: Response;
  try {
    response = await fetch(buildUrl(path as string, params, query), {
      method,
      cache: "no-store",
      signal: AbortSignal.timeout(SEND_TIMEOUT_MS),
      headers: {
        Accept: "application/json",
        ...(body === undefined ? {} : { "Content-Type": "application/json" }),
        ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
        ...headers,
      },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  } catch (error) {
    throw new ApiError(0, `The API could not be reached: ${(error as Error).message}`);
  }

  if (!response.ok) throw await toApiError(response);

  const text = await response.text();
  return (text ? JSON.parse(text) : undefined) as T;
}
