// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ApiError, apiGet, apiGetOrNull } from "./client";

const fetchMock = vi.fn();

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });

beforeEach(() => {
  vi.stubGlobal("fetch", fetchMock);
  vi.stubEnv("API_BASE_URL", "https://api.example.test/");
});

afterEach(() => {
  fetchMock.mockReset();
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

describe("apiGet", () => {
  it("fills the version and path parameters and skips empty query values", async () => {
    // A Response body can be read only once, so every call needs a new one.
    fetchMock.mockImplementation(async () => json({}));

    await apiGet("/api/v{version}/Products/{slug}", { params: { slug: "a b" } });
    await apiGet("/api/v{version}/Products", {
      query: { searchTerm: "", categoryId: undefined, page: 2 },
    });

    expect(fetchMock.mock.calls[0][0]).toBe("https://api.example.test/api/v1/Products/a%20b");
    expect(fetchMock.mock.calls[1][0]).toBe("https://api.example.test/api/v1/Products?page=2");
  });

  it("lets Next.js cache the response", async () => {
    fetchMock.mockResolvedValue(json([]));

    await apiGet("/api/v{version}/Categories", { revalidate: 300 });

    expect(fetchMock.mock.calls[0][1].next).toEqual({ revalidate: 300 });
  });

  it("retries once while the server is waking up", async () => {
    fetchMock.mockResolvedValueOnce(json({}, 503)).mockResolvedValueOnce(json(["ok"]));

    await expect(apiGet("/api/v{version}/Categories")).resolves.toEqual(["ok"]);
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it("gives up with an ApiError after two failed connections", async () => {
    fetchMock.mockRejectedValue(new TypeError("connect ECONNREFUSED"));

    await expect(apiGet("/api/v{version}/Categories")).rejects.toBeInstanceOf(ApiError);
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it("does not retry an ordinary error response", async () => {
    fetchMock.mockResolvedValue(json({}, 500));

    await expect(apiGet("/api/v{version}/Categories")).rejects.toMatchObject({ status: 500 });
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it("refuses to guess the API address in production", async () => {
    vi.stubEnv("API_BASE_URL", "");
    vi.stubEnv("NODE_ENV", "production");

    await expect(apiGet("/api/v{version}/Categories")).rejects.toThrow("API_BASE_URL");
  });
});

describe("apiGetOrNull", () => {
  it("turns a 404 into null", async () => {
    fetchMock.mockResolvedValue(json({}, 404));

    await expect(apiGetOrNull("/api/v{version}/blog/{slug}", { params: { slug: "x" } })).resolves.toBeNull();
  });
});
