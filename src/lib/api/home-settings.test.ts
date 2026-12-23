// @vitest-environment node
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { getMakersDesign } from "./home-settings";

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

it("gives the design the admin chose", async () => {
  fetchMock.mockResolvedValue(Response.json({ makersDesign: "Street" }));
  await expect(getMakersDesign()).resolves.toBe("Street");
});

it("gives the default design when the API is broken", async () => {
  fetchMock.mockRejectedValue(new Error("no connection"));
  await expect(getMakersDesign()).resolves.toBe("Open");
});

it("does not keep the visitor waiting while the API wakes up", async () => {
  vi.useFakeTimers();
  fetchMock.mockReturnValue(new Promise(() => {}));
  const design = getMakersDesign();
  await vi.advanceTimersByTimeAsync(2_000);
  await expect(design).resolves.toBe("Open");
});
