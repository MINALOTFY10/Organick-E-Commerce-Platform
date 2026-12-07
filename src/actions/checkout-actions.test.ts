import { beforeEach, describe, expect, it, vi } from "vitest";
import { redirect } from "next/navigation";
import { ApiError } from "@/lib/api/client";
import { authedSend } from "@/lib/session/authed-send";
import { placeOrder } from "./checkout-actions";

vi.mock("next/navigation", () => ({ redirect: vi.fn() }));
vi.mock("next/cache", () => ({ revalidatePath: vi.fn() }));
vi.mock("@/lib/session/authed-send", () => ({ authedSend: vi.fn() }));

const send = vi.mocked(authedSend);

function form(fields: Record<string, string>) {
  const data = new FormData();
  for (const [name, value] of Object.entries(fields)) data.set(name, value);
  return data;
}

beforeEach(() => vi.clearAllMocks());

describe("placeOrder", () => {
  it("orders to a saved address and shows the confirmation", async () => {
    send.mockResolvedValue({ id: "order-1" });

    await placeOrder({ message: "" }, form({ addressId: "address-1", customerNote: "  " }));

    expect(send).toHaveBeenCalledExactlyOnceWith("POST", "/api/v{version}/orders", {
      body: { addressId: "address-1", customerNote: null },
    });
    expect(redirect).toHaveBeenCalledWith("/thankyou?order=order-1");
  });

  it("keeps a new address when the order fails, so a retry does not save it twice", async () => {
    send.mockResolvedValueOnce({ id: "address-2" }).mockRejectedValueOnce(new ApiError(409, "Not enough stock."));

    const state = await placeOrder({ message: "" }, form({ addressId: "", line1: "1 Street" }));

    expect(state).toEqual({ message: "Not enough stock.", addressId: "address-2" });
    expect(redirect).not.toHaveBeenCalled();
  });
});
