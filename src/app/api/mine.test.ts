// @vitest-environment node
import { beforeEach, expect, it, vi } from "vitest";
import { getFavouriteIds, getMyReview } from "@/lib/account/account";
import { getAccessToken } from "@/lib/session/authed-send";
import { GET } from "./mine/[product]/route";

vi.mock("@/lib/account/account", () => ({ getFavouriteIds: vi.fn(), getMyReview: vi.fn() }));
vi.mock("@/lib/session/authed-send", () => ({ getAccessToken: vi.fn() }));

const ID = "0b0f1c1e-0000-4000-8000-000000000001";
const ask = (product: string) => GET(new Request("https://shop.example.test"), { params: Promise.resolve({ product }) });

beforeEach(() => {
  vi.mocked(getAccessToken).mockResolvedValue("token");
  vi.mocked(getFavouriteIds).mockResolvedValue([ID]);
  vi.mocked(getMyReview).mockResolvedValue({ id: "r", productId: ID, rating: 4, comment: "Good", status: "Pending", createdAt: "", lastModifiedAt: null });
});

it("tells a customer what they like and what they wrote, and no cache keeps it", async () => {
  const answer = await ask(ID);
  expect(await answer.json()).toEqual({ signedIn: true, liked: true, review: { rating: 4, comment: "Good", status: "Pending" } });
  expect(answer.headers.get("cache-control")).toContain("no-store");
});

it("asks nothing for a guest", async () => {
  vi.mocked(getAccessToken).mockResolvedValue(undefined);
  vi.mocked(getMyReview).mockClear();
  expect(await (await ask(ID)).json()).toEqual({ signedIn: false, liked: false, review: null });
  expect(getMyReview).not.toHaveBeenCalled();
});

it("refuses what is not an id", async () => expect((await ask("../me")).status).toBe(400));

it("says when the shop does not answer", async () => {
  vi.mocked(getMyReview).mockRejectedValue(new Error("asleep"));
  expect((await ask(ID)).status).toBe(503);
});
