import { act, cleanup, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { orderStatus } from "@/actions/account-order-actions";
import { useLiveStatus } from "./use-live-status";

const refresh = vi.hoisted(() => vi.fn());
vi.mock("next/navigation", () => ({ useRouter: () => ({ refresh }) }));
vi.mock("@/actions/account-order-actions", () => ({ orderStatus: vi.fn() }));

const answer = vi.mocked(orderStatus);
const wait = (seconds: number) => act(() => vi.advanceTimersByTimeAsync(seconds * 1000));
const look = (state: "visible" | "hidden") => act(async () => {
  vi.spyOn(document, "visibilityState", "get").mockReturnValue(state);
  document.dispatchEvent(new Event("visibilitychange"));
});

beforeEach(() => {
  vi.useFakeTimers();
  refresh.mockReset();
  answer.mockReset().mockResolvedValue("Pending");
});
afterEach(() => { cleanup(); vi.useRealTimers(); vi.restoreAllMocks(); });

describe("an open order page", () => {
  it("asks every half minute, and draws the page again only when the order moved", async () => {
    renderHook(() => useLiveStatus("o1", "Pending"));
    await wait(29);
    expect(answer).not.toHaveBeenCalled();
    await wait(1);
    expect(answer).toHaveBeenCalledExactlyOnceWith("o1");
    expect(refresh).not.toHaveBeenCalled();
    answer.mockResolvedValue("Confirmed");
    await wait(30);
    expect(refresh).toHaveBeenCalledOnce();
  });

  it.each(["Delivered", "NotDelivered", "Cancelled"])("does not ask when the order is %s", async (status) => {
    renderHook(() => useLiveStatus("o1", status));
    await wait(120);
    expect(answer).not.toHaveBeenCalled();
  });

  it("rests while nobody looks, and asks at once when the visitor comes back", async () => {
    renderHook(() => useLiveStatus("o1", "Shipped"));
    await look("hidden");
    await wait(120);
    expect(answer).not.toHaveBeenCalled();
    answer.mockResolvedValue("Delivered");
    await look("visible");
    expect(refresh).toHaveBeenCalledOnce();
  });

  it("stays as it is when the shop or the network does not answer", async () => {
    renderHook(() => useLiveStatus("o1", "Pending"));
    answer.mockResolvedValue(null);
    await wait(30);
    answer.mockRejectedValue(new Error("offline"));
    await wait(30);
    expect(answer).toHaveBeenCalledTimes(2);
    expect(refresh).not.toHaveBeenCalled();
  });

  it("does not ask a second time before the first answer is there", async () => {
    answer.mockReturnValue(new Promise(() => {}));
    renderHook(() => useLiveStatus("o1", "Pending"));
    await wait(90);
    expect(answer).toHaveBeenCalledOnce();
  });
});
