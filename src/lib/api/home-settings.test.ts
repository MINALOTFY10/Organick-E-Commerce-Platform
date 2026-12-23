// @vitest-environment node
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { getHomeDesigns } from "./home-settings";

const fetchMock = vi.fn();

beforeEach(() => {
  vi.stubGlobal("fetch", fetchMock);
  vi.stubEnv("API_BASE_URL", "https://api.example.test");
});

afterEach(() => {
  fetchMock.mockReset();
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
  vi.useRealTimers();
});

const DEFAULTS = { makers: "Open", oranges: "Sunrise" };

it("gives the designs the admin chose", async () => {
  fetchMock.mockResolvedValue(Response.json({ makersDesign: "Street", orangesDesign: "Heap" }));
  await expect(getHomeDesigns()).resolves.toEqual({ makers: "Street", oranges: "Heap" });
});

it("gives the default for a design the API does not know yet, or that we do not have", async () => {
  fetchMock.mockResolvedValue(Response.json({ makersDesign: "Street" }));
  await expect(getHomeDesigns()).resolves.toEqual({ makers: "Street", oranges: "Sunrise" });

  fetchMock.mockResolvedValue(Response.json({ makersDesign: "Carousel", orangesDesign: "BigOne" }));
  await expect(getHomeDesigns()).resolves.toEqual({ makers: "Open", oranges: "BigOne" });
});

it("gives the default designs when the API is broken", async () => {
  fetchMock.mockRejectedValue(new Error("no connection"));
  await expect(getHomeDesigns()).resolves.toEqual(DEFAULTS);
});

it("does not keep the visitor waiting while the API wakes up", async () => {
  vi.useFakeTimers();
  fetchMock.mockReturnValue(new Promise(() => {}));
  const designs = getHomeDesigns();
  await vi.advanceTimersByTimeAsync(2_000);
  await expect(designs).resolves.toEqual(DEFAULTS);
});
