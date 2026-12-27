import { revalidatePath } from "next/cache";
import { beforeEach, expect, it, vi } from "vitest";
import type { BreadDesign } from "@/app/[locale]/_home/bread/designs";
import type { KitchenDesign } from "@/app/[locale]/_home/kitchen/designs";
import type { MakersDesign } from "@/app/[locale]/_home/makers/designs";
import type { OrangesDesign } from "@/app/[locale]/_home/oranges/designs";
import { ApiError } from "@/lib/api/client";
import { requireAdmin } from "@/lib/auth-utils";
import { authedSend } from "@/lib/session/authed-send";
import { chooseBreadDesign, chooseKitchenDesign, chooseMakersDesign, chooseOrangesDesign } from "./home-actions";

vi.mock("next/cache", () => ({ revalidatePath: vi.fn() }));
vi.mock("@/lib/auth-utils", () => ({ requireAdmin: vi.fn(), requireAuth: vi.fn() }));
vi.mock("@/lib/session/authed-send", () => ({ authedSend: vi.fn() }));

beforeEach(() => vi.resetAllMocks());

it("saves the choice and throws away the home page's copy of it", async () => {
  await expect(chooseMakersDesign("Street")).resolves.toMatchObject({ success: true });

  expect(authedSend).toHaveBeenCalledExactlyOnceWith("PUT", "/api/v{version}/home-settings", { body: { makersDesign: "Street" } });
  expect(revalidatePath).toHaveBeenCalledWith("/", "layout");
});

it("saves orange season without touching the makers", async () => {
  await expect(chooseOrangesDesign("Heap")).resolves.toMatchObject({ success: true });
  expect(authedSend).toHaveBeenCalledExactlyOnceWith("PUT", "/api/v{version}/home-settings", { body: { orangesDesign: "Heap" } });
});

it("saves the kitchen without touching the others", async () => {
  await expect(chooseKitchenDesign("Sheets")).resolves.toMatchObject({ success: true });
  expect(authedSend).toHaveBeenCalledExactlyOnceWith("PUT", "/api/v{version}/home-settings", { body: { kitchenDesign: "Sheets" } });
});

it("saves the bread without touching the others", async () => {
  await expect(chooseBreadDesign("Oven")).resolves.toMatchObject({ success: true });
  expect(authedSend).toHaveBeenCalledExactlyOnceWith("PUT", "/api/v{version}/home-settings", { body: { breadDesign: "Oven" } });
});

it("refuses a design that does not exist", async () => {
  await expect(chooseMakersDesign("Carousel" as MakersDesign)).resolves.toMatchObject({ success: false });
  await expect(chooseOrangesDesign("Pyramid" as OrangesDesign)).resolves.toMatchObject({ success: false });
  await expect(chooseKitchenDesign("Fridge" as KitchenDesign)).resolves.toMatchObject({ success: false });
  await expect(chooseBreadDesign("Toaster" as BreadDesign)).resolves.toMatchObject({ success: false });
  expect(authedSend).not.toHaveBeenCalled();
});

it("saves nothing for someone who is not an admin", async () => {
  vi.mocked(requireAdmin).mockRejectedValue(new Error("redirect to /unauthorized"));
  await expect(chooseMakersDesign("Street")).rejects.toThrow();
  await expect(chooseOrangesDesign("Heap")).rejects.toThrow();
  await expect(chooseKitchenDesign("List")).rejects.toThrow();
  await expect(chooseBreadDesign("Oven")).rejects.toThrow();
  expect(authedSend).not.toHaveBeenCalled();
});

it("says why when the API refuses", async () => {
  vi.mocked(authedSend).mockRejectedValue(new ApiError(409, "Please try again."));
  await expect(chooseMakersDesign("Open")).resolves.toEqual({ success: false, message: "Please try again.", status: 409 });
  expect(revalidatePath).not.toHaveBeenCalled();
});
